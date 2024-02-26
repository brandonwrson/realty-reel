import os
import requests
from flask_restx import Resource, reqparse
from flask import (
    g, session, make_response, current_app, jsonify, send_file
)
from werkzeug.datastructures import FileStorage

from app.namespaces import upload_ns
from app.ext.db import db_session
from app.models import Raw, Project
from app.helpers.extensions import VIDEO_EXT, IMAGE_EXT, GIF_EXT
from app.controllers.file_controller import save_file, delete_file

ALLOWED_EXT = set(VIDEO_EXT + IMAGE_EXT + GIF_EXT)

def allowed_file(filename):
    return '.' in filename and filename.split('.')[-1].lower() in ALLOWED_EXT

file_upload = upload_ns.parser()
file_upload.add_argument('file', type=FileStorage, location='files', required=True, help='File to be uploaded')

@upload_ns.route('/upload/<project_id>')
class Upload(Resource):
    
    @upload_ns.expect(file_upload)
    def put(self, project_id):
        args = file_upload.parse_args()
        file = args['file']
        if file.filename == '':
            return {"message" : "Error empty filename!"}, 400
        
        user = g.user
        if user is None:
            return {"message" : "Error user not logged in!"}, 401
        
        if not allowed_file(file.filename):
            return {"message" : "Error file type not allowed!"}, 400
        
        upload = save_file(file)
        if upload is None:
            return {'message' : 'Error uploading file!'}, 500
        
        upload.raw_id
        project = Project.query.filter_by(proj_id=project_id).first()
        if (project is None):
            return {'message' : f'Project {id} not found!'}, 404
        elif(project.user_id != user.id):
            return {'message' : 'Not authorized!'}, 401
        else:
            project.raw_id= upload.raw_id
            db_session.commit() 
            return make_response({'message' : 'Success!', 
                            'id' : project.proj_id,
                            'user_id' : project.user_id,
                            'raw_id' : project.raw_id,
                            }, 201)
    
@upload_ns.route('/getId/<upload_id>')
class GetRaw(Resource):
    
    def get(self, upload_id):
        user = g.user
        if user is None:
            return {"message" : "Error user not logged in!"}, 401
        
        upload = Raw.query.filter_by(raw_id=upload_id).first()
        if upload is None:
            return {"message" : "Error upload not found!"}, 404
        
        if upload.user != user:
            return {"message" : "Error upload not owned by user!"}, 401
        
        return upload.json(), 200
    
@upload_ns.route('/getUser')
class GetRawUser(Resource):
    
    def get(self):
        user = g.user
        if user is None:
            return {"message" : "Error user not logged in!"}, 401
        
        user_id = user.user_id
        uploads = Raw.query.filter_by(user_id=user_id).all()
        
        if len(uploads) > 0 and uploads[0].user != g.user:
            return {"message" : "Error upload not owned by user!"}, 401
        
        uploads_data = [upload.json() for upload in uploads]
        return {'uploads': uploads_data}, 200

    

@upload_ns.route('/download/<upload_id>')
class GetRawVid(Resource):
#download endpoint for raw videos
#TODO once the video editing is done have a different endpoint for the edited videos if nessecary
    def get(self, upload_id):
        user = g.user
        if user is None:
            return {"message" : "Error user not logged in!"}, 401
        
        upload = Raw.query.filter_by(raw_id=upload_id).first()
        if upload is None:
            return {"message" : "Error upload not found!"}, 404
        
        if upload.user != user:
            return {"message" : "Error upload not owned by user!"}, 401
        
        return send_file(os.path.join(os.path.dirname(current_app.root_path), upload.filepath), as_attachment=True)
    
@upload_ns.route('/downloadEdited', methods=['GET'])
@upload_ns.doc(params={'filePath': 'Path to the video file on the server'})
class GetEditedVid(Resource):
    def get(self):
        parser = reqparse.RequestParser()
        parser.add_argument('filePath', type=str, help='Path to the video file on the server', required=True)
        args = parser.parse_args()
        file_path = args['filePath']

        # Construct the full path to the file
        # If your application is structured such that the 'instance' folder is at the root, 
        # then you need to construct the path from the root_path.
        # Adjust the path below if your files are in a different location.
        full_path = os.path.join(current_app.root_path, '..', file_path)

        # Check if the file exists before attempting to send it
        if not os.path.isfile(full_path):
            return {'message': 'File not found'}, 404

        try:
            return send_file(
                path_or_file=full_path,
                as_attachment=True,
                mimetype='video/mp4'  # Assuming the file is an mp4 video
            )
        except Exception as e:
            return {'message': str(e)}, 500
    
@upload_ns.route('/delete/<upload_id>')
class DeleteRaw(Resource):
    def delete(self, upload_id):
        user = g.user
        if user is None:
            return {"message" : "Error user not logged in!"}, 401
        
        upload = Raw.query.filter_by(raw_id=upload_id).first()
        if upload is None:
            return {"message" : "Error upload not found!"}, 404
        
        if upload.user != user:
            return {"message" : "Error upload not owned by user!"}, 401
        
        try:
            if delete_file(upload):
                return {"message" : "Success!", "raw" : upload.json()}, 200
            else:
                return {"message" : "Success!", "raw" : None}, 200
        except Exception as e:
            return {"message" : "Error deleting file!", "error" : e}, 500