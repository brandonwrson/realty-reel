from flask_restx import Namespace, Resource, reqparse
from app.controllers.rekognition_controller import get_rekognition_client
from flask import request, current_app
from werkzeug.utils import secure_filename
import boto3
import os
from botocore.exceptions import NoCredentialsError


rekognition_ns = Namespace('rekognition', description='AWS Rekognition operations')


@rekognition_ns.route('/upload-video', methods=['POST'])
class VideoUploadResource(Resource):
    def post(self):
        
        rekognition_client = get_rekognition_client()
        rekognition_response = rekognition_client.start_label_detection(
            Video={
                'S3Object': {
                    'Bucket': 'rekognition-test2',
                    'Name': 'testhousetour2.mp4'
                }
            }
        )
        job_id = rekognition_response['JobId']
        return {'JobId': job_id}, 202

@rekognition_ns.route('/get-video-labels/<job_id>')
class GetVideoLabelsResource(Resource):
    def get(self, job_id):
        rekognition_client = get_rekognition_client()
        response = rekognition_client.get_label_detection(
            JobId=job_id,
            AggregateBy="SEGMENTS",
            SortBy="TIMESTAMP",
        )
        if response['JobStatus'] == 'SUCCEEDED':
            
            return {'Labels': response['Labels']}
        else:
            return {'JobStatus': response['JobStatus']}, 202







