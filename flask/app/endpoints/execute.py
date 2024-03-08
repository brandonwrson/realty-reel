import os
from flask_restx import Resource
from flask import (
    g, current_app, send_file
)
from werkzeug.datastructures import FileStorage

from app.namespaces import exec_ns
from app.ext.db import db_session
from app.models import Raw, Project
from app.helpers.extensions import VIDEO_EXT, IMAGE_EXT, GIF_EXT
from app.controllers.moviepy_controller import edit_video

from app.controllers.project_controller import update_project
from app.controllers.file_controller import save_file, delete_file, hash_file

ALLOWED_EXT = set(VIDEO_EXT)

def allowed_file(filename):
    return '.' in filename and filename.split('.')[-1].lower() in ALLOWED_EXT

file_upload = exec_ns.parser()
file_upload.add_argument('file', type=FileStorage, location='files', required=True, help='File to be uploaded')
file_upload.add_argument('tags', type=str, required=True, help='Tags to be added to the video')

# @exec_ns.route('/')
# class ExecuteAll(Resource):
    
#     @exec_ns.expect(file_upload)
#     def put(self):
#         args = file_upload.parse_args()
#         file = args['file']
#         if file.filename == '':
#             return {"message" : "Error empty filename!"}, 400
        
#         user = g.user
#         if user is None:
#             return {"message" : "Error user not logged in!"}, 401
        
#         if not allowed_file(file.filename):
#             return {"message" : "Error file type not allowed!"}, 400
        
#         upload = save_file(file)
        
#         print("Editing video...")
#         tags = args['tags'].split(',')
#         print(f"tags: {tags}")
#         out_path = edit_video(upload, tags)
        
#         print("Removing raw file...")
#         delete_file(upload)
        
#         print("Sending edited video...")
        
#         full_out_path = os.path.join(os.path.dirname(current_app.root_path), out_path)
#         return send_file(full_out_path, as_attachment=True)
    
edit_parser = exec_ns.parser()
edit_parser.add_argument('project_id', type=str, required=True, help='Project id to be edited')
edit_parser.add_argument('tags', type=str, required=True, help='Tags to be added to the video')
@exec_ns.route('/edit/')
class EditVideo(Resource):
    
    @exec_ns.expect(edit_parser)
    def get(self):
        user = g.user
        if user is None:
            return {"message" : "Error user not logged in!"}, 401
        
        args = edit_parser.parse_args()
        proj_id = args['project_id']
        
        project = Project.query.filter_by(proj_id=proj_id).first()
        if project is None:
            return {"message": "Error project not found!"}, 404

        # Update the status of the project to "Generating Subtitles"
        project.status = "Generating Subtitles"
        
        raw_id = project.raw_id
        upload = Raw.query.filter_by(raw_id=raw_id).first()
        if upload is None:
            return {"message" : "Error upload not found!"}, 404
        
        if upload.user != user:
            return {"message" : "Error upload not owned by user!"}, 401
        
        print("Editing video...")
        tags = args['tags'].split(',')
        out_path = edit_video(upload, project, tags)
        
        print("Sending edited video...")
        
        full_out_path = os.path.join(os.path.dirname(current_app.root_path), out_path)
        
        with open(out_path, 'rb') as file:
            edited_id = hash_file(file, user.id)

        edited_video = Raw(hash=edited_id, user=user, filepath=out_path, size=os.path.getsize(out_path))
        db_session.add(edited_video)
        project.edited_id = edited_id
        # Make sure to commit the changes after updating the project status
        db_session.commit()

        # Update the status of the project to "Complete"
        project.status = "Complete"

        return send_file(full_out_path, as_attachment=True)
