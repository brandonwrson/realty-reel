import os
from flask_restx import Resource
from flask import (
    g, current_app, send_file
)
from werkzeug.datastructures import FileStorage
from werkzeug.utils import secure_filename

from app.namespaces import exec_ns
from app.db import db_session
from app.models import Raw
from app.helpers.extensions import VIDEO_EXT, IMAGE_EXT, GIF_EXT
from app.helpers.aws_helpers import upload_to_s3, delete_from_s3
from app.controllers.rekognition_controller import trigger_rekognition, get_rekognition_labels
from app.controllers.moviepy_controller import edit_video

ALLOWED_EXT = set(VIDEO_EXT)

def allowed_file(filename):
    return '.' in filename and filename.split('.')[-1].lower() in ALLOWED_EXT

file_upload = exec_ns.parser()
file_upload.add_argument('file', type=FileStorage, location='files', required=True, help='File to be uploaded')
file_upload.add_argument('tags', type=str, required=True, help='Tags to be added to the video')

@exec_ns.route('/')
class ExecuteAll(Resource):
    
    @exec_ns.expect(file_upload)
    def put(self):
        args = file_upload.parse_args()
        file = args['file']
        if file.filename == '':
            return '{"message" : "Error empty filename!"}', 400
        
        user = g.user
        if user is None:
            return '{"message" : "Error user not logged in!"}', 401
        
        if not allowed_file(file.filename):
            return '{"message" : "Error file type not allowed!"}', 400
        
        local_dir = os.path.join(current_app.config['UPLOAD_FOLDER'], str(user.user_id))
        if not os.path.exists(local_dir):
            os.makedirs(local_dir)
        
        local_path = os.path.join(local_dir, secure_filename(file.filename))
        new_name = file.filename
        i = 0
        while os.path.exists(local_path):
            i += 1
            filename, ext = os.path.splitext(file.filename)
            new_name = secure_filename(f"{filename}_{i}{ext}")
            local_path = os.path.join(local_dir, new_name)
            
        print("Saving file to:", local_path)
        
        file.save(local_path)
        
        out = None

        try: 
            print("Uploading to S3...")
            s3_bucket_name = 'rekognition-test2'
            s3_filename = upload_to_s3(local_path, new_name, s3_bucket_name)
            print("Starting Rekognition...")
            job_id = trigger_rekognition(s3_bucket_name, s3_filename)
            label_data = get_rekognition_labels(job_id)
            if 'JobStatus' in label_data:
                return label_data, 500
            
            upload = Raw(user=g.user, filepath=local_path, size=os.path.getsize(local_path))
            print("Rekognition complete!")
      
            upload.labels = label_data['Labels']
            
            print("Added to database!")

        except Exception as e:
            os.remove(local_path)
            out = {"message" : "Error processing file!", "error" : str(e) }, 500

        try:
            delete_from_s3(s3_filename, s3_bucket_name)
            print("Deleted from S3!")
        except Exception as e:
            out = {"message" : "Error deleting from S3!", "error" : str(e) }, 500
        
        print("Editing video...")
        tags = args['tags'].split(',')
        print(f"tags: {tags}")
        out_path = edit_video(upload, tags)
        
        print("Removing raw file...")
        os.remove(local_path)
        
        print("Sending edited video...")
        
        full_out_path = os.path.join(os.path.dirname(current_app.root_path), out_path)
        return send_file(full_out_path, as_attachment=True)