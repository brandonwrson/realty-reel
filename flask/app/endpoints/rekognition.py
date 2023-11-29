from flask_restx import Namespace, Resource, reqparse
from app.controllers.rekognition_controller import get_rekognition_client, get_rekognition_labels
from app.controllers.moviepy_controller import edit_video
from flask import request, current_app
from werkzeug.utils import secure_filename
import boto3
import os
import time
from botocore.exceptions import NoCredentialsError
from app.models import Raw


from app.namespaces import rekognition_ns

@rekognition_ns.route('/get-video-labels/<raw_id>')
class GetVideoLabelsResource(Resource):
    def get(self, raw_id):
        upload = Raw.query.filter_by(raw_id=raw_id).first()
        if upload is None:
            return {'message': 'Error raw_id not found'}, 404
        out = edit_video(upload)
        
        return out, 200








