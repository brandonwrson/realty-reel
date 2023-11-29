import os
from flask_restx import Resource, reqparse
from flask import (
    g, session, make_response, current_app, jsonify, send_file
)
from werkzeug.datastructures import FileStorage
from werkzeug.utils import secure_filename

from app.namespaces import upload_ns
from app.db import db_session
from app.models import Raw
from app.helpers.extensions import VIDEO_EXT, IMAGE_EXT, GIF_EXT
from app.helpers.aws_helpers import upload_to_s3, delete_from_s3
from app.controllers.rekognition_controller import trigger_rekognition, get_rekognition_labels

ALLOWED_EXT = set(VIDEO_EXT + IMAGE_EXT + GIF_EXT)

def allowed_file(filename):
    return '.' in filename and filename.split('.')[-1].lower() in ALLOWED_EXT

file_upload = upload_ns.parser()
file_upload.add_argument('file', type=FileStorage, location='files', required=True, help='File to be uploaded')

@upload_ns.route('/upload')
class Upload(Resource):
    
    @upload_ns.expect(file_upload)
    def put(self):
        args = file_upload.parse_args()
        file = args['file']
        if file.filename == '':
            return '{"message" : "Error empty filename!"}', 400
        
        # user = g.user
        # if user is None:
        #     return '{"message" : "Error user not logged in!"}', 401
        
        if not allowed_file(file.filename):
            return '{"message" : "Error file type not allowed!"}', 400
        
        #local_dir = os.path.join(current_app.config['UPLOAD_FOLDER'], str(user.user_id))
        local_dir = os.path.join(current_app.config['UPLOAD_FOLDER'])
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
            
            #upload = Raw(user=g.user, filepath=local_path, size=os.path.getsize(local_path))
            upload = Raw(filepath=local_path, size=os.path.getsize(local_path))
            print("Rekognition complete!")
      
            upload.labels = label_data['Labels']
            db_session.add(upload)
            db_session.commit()
            
            print("Added to database!")

        except Exception as e:
            os.remove(local_path)
            out = {"message" : "Error processing file!", "error" : str(e) }, 500

        try:
            delete_from_s3(s3_filename, s3_bucket_name)
            print("Deleted from S3!")
        except Exception as e:
            out = {"message" : "Error deleting from S3!", "error" : str(e) }, 500
        
        if out is not None:
            return out
        
        return upload.json(), 200
    
@upload_ns.route('/getId/<int:upload_id>')
class GetRaw(Resource):
    
    def get(self, upload_id):
        user = g.user
        if user is None:
            return '{"message" : "Error user not logged in!"}', 401
        
        upload = Raw.query.filter_by(raw_id=upload_id).first()
        if upload is None:
            return '{"message" : "Error upload not found!"}', 404
        
        if upload.user != user:
            return '{"message" : "Error upload not owned by user!"}', 401
        
        return upload.json(), 200
    
@upload_ns.route('/getUser')
class GetRawUser(Resource):
    
    def get(self):
        user = g.user
        if user is None:
            return '{"message" : "Error user not logged in!"}', 401
        
        user_id = user.user_id
        uploads = Raw.query.filter_by(user_id=user_id).all()
        
        if len(uploads) > 0 and uploads[0].user != g.user:
            return '{"message" : "Error upload not owned by user!"}', 401
        
        uploads_data = [upload.json() for upload in uploads]
        return {'uploads': uploads_data}, 200

    

@upload_ns.route('/downloadraw/<int:upload_id>')
class GetRawVid(Resource):
#download endpoint for raw videos
#TODO once the video editing is done have a different endpoint for the edited videos if nessecary
    def get(self, upload_id):
        user = g.user
        if user is None:
            return '{"message" : "Error user not logged in!"}', 401
        
        upload = Raw.query.filter_by(raw_id=upload_id).first()
        if upload is None:
            return '{"message" : "Error upload not found!"}', 404
        
        if upload.user != user:
            return '{"message" : "Error upload not owned by user!"}', 401
        
        return send_file(os.path.join(os.path.dirname(current_app.root_path), upload.filepath), as_attachment=True)
    