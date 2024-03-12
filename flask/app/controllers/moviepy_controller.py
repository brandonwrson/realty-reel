import boto3
import time
from flask import current_app
import os
from flask import Flask
import json
import io
from PIL import Image
import numpy as np
from app.controllers.rekognition_controller import upload_to_s3
from app.models import Project
from moviepy.editor import *
import moviepy.video.fx.all as vfx
from app.ext.db import db_session

from app.controllers.openai_controller import generate_completion
from app.helpers.aws_helpers import delete_from_s3
from flask import (
    g, session, make_response, current_app, jsonify
)

def edit_video(upload, project, tags):
    clips = parseJSON(upload.labels, project, tags)
    out_path, img_link  = videoEdit(clips, project, upload.filepath)
    return out_path, img_link

def parseJSON(data, project, userTags):
    
    # Parses frontend tags with spaces in them
    temp = []
    for x in userTags:
        temp.append(x.replace("%20"," "))
    userTags = temp
    print(userTags)    

    # Saving JSON file for debug purposes
    #save_file = open("test","w")
    #json.dump(data, save_file, indent = 6)  
    #save_file.close()

    clips = []
    for x in data:
        # Filters to clips with user label over 3 seconds long
        if ((x["Label"]["Name"] in userTags) and (x["DurationMillis"] > 1000) ):
            clips.append([x["Label"]["Name"],x["StartTimestampMillis"],x["EndTimestampMillis"]])

    print("--- Initial Timestamps ---")
    for x in clips:
        print(x)

    # Number of beds/baths
    num_bed = project.numbeds
    num_bath = project.numbath

    # Sort clips by Longest -> Shortest
    clips.sort(key=lambda x: x[1]-x[2])

    # Get the longest clips of each tag
    # Also gets the top x number of clips for bedrooms and bathrooms 
    longest_clips = []
    for x in userTags:
        num_loops = 1
        start_index = 0
        
        # Sets the number of longest clips we need to grab per tag
        if x == "Bedroom": 
            num_loops = num_bed
        elif x == "Bathroom":
            num_loops = num_bath

        # Finds the longest clips we need per tag
        for i in range(0,num_loops):
            for j in range(start_index,len(clips)):
                if clips[j][0] == x:
                    longest_clips.append(clips[j])
            
                    # Bumps the starting index past the longest clip
                    # so we can find the second-longest etc etc
                    start_index = j+1
                    break

    # Order clips in order they appear in video
    longest_clips.sort(key=lambda longest_clips: longest_clips[1])
    print(longest_clips)

    # Handle potential overlaps
    for x in longest_clips:
        for y in longest_clips:
            if x[1] < y[1] and x[2] >= y[2]: # If x completely overlaps y: [x------(y---------)----------]
                print("Full overlap detected between: ",x,"and",y,"\n")
                y[0] = "remove" # Mark index for removal
            if x[1] < y[1] and x[2] > y[1] and x[2] < y[2]: # If x partially overlaps y: [x------(y---]----)
                print("partial overlap detected between: ",x,"and",y,"\n")
                x[2] = y[1] # Include overlap in y and remove it from x

    # Calculate desired clip runtime
    targetRuntime = 30000 
    clipsRuntime = 0
    targetClipRuntime = (targetRuntime / len(clips))

    # Get runtime of all clips before trimming
    for x in longest_clips:
        length = x[2]-x[1]
        clipsRuntime += length
    print("Old clips length:",clipsRuntime)

    # If video is > 30s
    if (clipsRuntime > targetRuntime):
        numOffendingClips = len(longest_clips)
        dynamicTargetRuntime = targetRuntime 
        for x in longest_clips:
            if x[2]-x[1] < targetClipRuntime:
                numOffendingClips -= 1
                dynamicTargetRuntime -= x[2]-x[1]

        targetClipRuntime = (dynamicTargetRuntime / numOffendingClips)
        print(targetClipRuntime)

        # Trims clips
        for x in longest_clips:
            length = x[2]-x[1]
            if (length > targetClipRuntime):
                x[2] = x[2] - ((length - targetClipRuntime) / 2)
                x[1] = x[1] + ((length - targetClipRuntime) / 2)

    # Mark non-tagged clips for speed up
    all_clips = []
    for i in range(0,len(longest_clips)):
        if i == 0:
            #if longest_clips[i][1] < 20000:
            all_clips.append(("Speed",0,longest_clips[i][1]))
            all_clips.append(longest_clips[i])
        else:
            #if longest_clips[i][1] - longest_clips[i-1][2] < 20000:
            all_clips.append(("Speed",longest_clips[i-1][2],longest_clips[i][1]))
            all_clips.append(longest_clips[i])

    # Print final clips
    print("--- Final Timestamps ---")
    for x in all_clips:
        print(x)

    return all_clips    

def videoEdit(clips, project, local_dir):

    project = Project.query.filter_by(proj_id=project.proj_id).first()
    if project is None:
        return {"message": "Error project not found!"}, 404
    
    project.progress = 5
    db_session.commit()

    video = VideoFileClip(local_dir)

    resolution = video.size
    
    if resolution[0] >= resolution[1]:
        video = vfx.crop(video, x_center=resolution[0]/2, y_center=resolution[1]/2, width=(resolution[0]/16)*9, height=resolution[1])

    elif resolution[1] > resolution[0]:
        video = vfx.crop(video, x_center=resolution[0]/2, y_center=resolution[1]/2, width=resolution[0], height=resolution[0]/9*16)

    """
    # If vertical video, ensure it outputs as vertical
    if video.rotation == 90:
        video = video.resize(video.size[::-1])
        video.rotation = 0

    elif video.rotation == 0:
        resolution = video.size
        print(resolution)
        video = vfx.crop(video, x1=(resolution[0]-(resolution[0]*(9/16)))/2, y1=0, width=resolution[1]*(9/16), height=resolution[1])
    """
    resolution = video.size
    
        
    # Add clips to list of subclips
    composite_clips = []
    bucket_name = "realtyreel-public-images"
    print("Generating subtitles...")
    project.status = "Generating Subtitles"
    db_session.commit()

    text = project.address1 + " " + project.address2 + "\n" + project.city + " " + project.state + " " + str(project.zip) + "\n" + str(project.numbeds) + " bedrooms " + str(project.numbath) + " bathrooms\n" + "$"+str(round(project.rent,2))
    img_link = ''
    font_size = resolution[1] * 24 / 720
    font_size = round(font_size)
    print(font_size)

    project.progress = 10
    db_session.commit()

    numClips = len(clips)

    for count, x in enumerate(clips):

        project.progress += 70 // numClips
        db_session.commit()

        # Out of scope of else so it can be used in subtitles section
        real_clip = video.subclip(x[1] / 1000,x[2] / 1000)

        if x[0] == "Speed":
            real_clip = real_clip.fx(vfx.speedx, 8.0)

        middle_timestamp = (x[1] + x[2]) / 2 / 1000
        frame = video.get_frame(middle_timestamp)
        # Convert image to PNG
        img = Image.fromarray(frame.astype('uint8'), 'RGB')
        img_byte_arr = io.BytesIO()
        img.save(img_byte_arr, format='PNG')  
        img_byte_arr = img_byte_arr.getvalue() 
        filename = str(middle_timestamp) + ".png"
        # Upload it to S3 bucket
        upload_to_s3(bucket_name=bucket_name, object_filename=filename, image=img_byte_arr)
        # Generate subtitles through S3 url and using OpenAI
        image_url = f"https://{bucket_name}.s3.us-west-1.amazonaws.com/{filename}"
        txt_clip2 = TextClip(text, font='Arial', fontsize=font_size, color='white', method="caption",size=video.size).set_position((0,-0.4), relative=True).set_duration(real_clip.duration)

        if x[0] != "Speed":
            subtitle = generate_completion(image_url).message.content
            
            # Strip quotations
            subtitle = subtitle.strip(chr(34))

            # Generate subtitles
            # 0->1 in y axis pushes it down
            # 0 in x axis seems to center it
            txt_clip = TextClip(subtitle, font='Arial', fontsize=font_size, color='white', method="caption",size=video.size).set_position((0,0.4), relative=True).set_duration(real_clip.duration)

            # Concat clips
            composite_clip = CompositeVideoClip([real_clip, txt_clip, txt_clip2])
            composite_clips.append(composite_clip)
        else:
            composite_clip = CompositeVideoClip([real_clip, txt_clip2])
            composite_clips.append(composite_clip)
        
        
        # Delete from S3
        if count >= 1:
            delete_from_s3(filename, bucket_name=bucket_name)
        else:
            img_link = image_url
        
    

    

    # Update the status of the project to "Editing Video"
    project.status = "Editing Video"
    db_session.commit()
    print("Editing Video")

    project.progress = 90
    db_session.commit()

    # Concatenate clips
    final_clip = concatenate_videoclips(composite_clips)

    # Remove audio
    final_clip = final_clip.without_audio()

    # Create final video
    edited_title = os.path.basename(local_dir)
    edited_title = ".".join(edited_title.split(".")[:-1]) + "_edited.mp4"

    project.progress = 95
    db_session.commit()
    
    #local_dir = os.path.join(current_app.config['EDITED_FOLDER'], str(user.user_id), edited_title)
    local_dir = os.path.join(current_app.config['EDITED_FOLDER'], edited_title)
    if not os.path.exists(os.path.dirname(local_dir)):
            os.makedirs(os.path.dirname(local_dir))
    final_clip.write_videofile(local_dir, codec='libx264', audio_codec='aac', fps=24, threads=4)

    project.progress = 100
    project.status = "Complete"
    db_session.commit()
    
    return local_dir, img_link
