from flask_restx import Namespace, Resource, reqparse
from app.controllers.rekognition_controller import get_rekognition_client, get_rekognition_labels
from flask import request, current_app
from werkzeug.utils import secure_filename
import boto3
import os
import time
from botocore.exceptions import NoCredentialsError

from app.namespaces import rekognition_ns

@rekognition_ns.route('/get-video-labels/<job_id>')
class GetVideoLabelsResource(Resource):
    def get(self, job_id):
        return get_rekognition_labels(job_id)








