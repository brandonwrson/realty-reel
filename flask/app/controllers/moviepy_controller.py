import boto3
import time
from flask import current_app
import os
from flask import Flask
import json
from moviepy.editor import *

from flask import (
    g, session, make_response, current_app, jsonify
)

def parseJSON(data, userTags):
    
    # Hard-coded placeholder
    userTags = ["Kitchen", "Shower"]

    clips = []
    for x in data["Labels"]:
        # Filters to clips with user label over 3 seconds long
        if ((x["Label"]["Name"] in userTags) and (x["DurationMillis"] > 2000) ):
            clips.append([x["Label"]["Name"],x["StartTimestampMillis"],x["EndTimestampMillis"]])

    return clips    

def videoEdit(clips):

    user = g.user

    # Input video (hard-coded temp)
    video_title = "testhousetour2.mp4"
    local_dir = os.path.join(current_app.config['UPLOAD_FOLDER'], str(user.user_id),video_title)
    video = VideoFileClip(local_dir)
    
    # If vertical video, ensure it outputs as vertical
    if video.rotation == 90:
        video = video.resize(video.size[::-1])
        video.rotation = 0

    # Add clips to list of subclips
    subclips = []
    for x in clips:
        subclips.append(video.subclip(x[1] / 1000,x[2] / 1000)) # converts ms to s rounded down

    # Concatenate clips
    final_clip = concatenate_videoclips(subclips)

    # Create final video
    edited_title = "edited_video.mp4"

    local_dir = os.path.join(current_app.config['EDITED_FOLDER'], str(user.user_id),edited_title)
    final_clip.write_videofile(local_dir)