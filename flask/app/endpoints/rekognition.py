from flask_restx import Namespace, Resource, reqparse
from app.controllers.rekognition_controller import get_rekognition_client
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
        rekognition_client = get_rekognition_client()
        while True:
            response = rekognition_client.get_label_detection(
                JobId=job_id,
                AggregateBy="SEGMENTS",
                SortBy="TIMESTAMP",
            )
            if response['JobStatus'] == 'SUCCEEDED':
                # Call another function on success
                # another_function(response['Labels'])
                return {'Labels': response['Labels']}
            elif response['JobStatus'] == 'FAILED':
                return {'JobStatus': 'FAILED'}, 500
            time.sleep(5) 








