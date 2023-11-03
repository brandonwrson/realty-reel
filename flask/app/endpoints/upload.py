import os

from flask_restx import Resource, reqparse
from flask import (
    g, session, make_response, current_app
)
from werkzeug.datastructures import FileStorage
from werkzeug.utils import secure_filename

from app.namespaces import upload_ns
from app.db import db_session
from app.models import Raw
from app.helpers.extensions import VIDEO_EXT, IMAGE_EXT, GIF_EXT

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
        
        user = g.user
        if user is None:
            return '{"message" : "Error user not logged in!"}', 401
        
        if not allowed_file(file.filename):
            return '{"message" : "Error file type not allowed!"}', 400
        
        local_path = os.path.join(current_app.config['UPLOAD_FOLDER'], secure_filename(file.filename))
        file.save(local_path)

        upload = Raw(user=g.user, filepath=local_path, size=os.path.getsize(local_path))
        db_session.add(upload)
        db_session.commit()        
        
        return '{"message" : "File uploaded successfully!"}', 200