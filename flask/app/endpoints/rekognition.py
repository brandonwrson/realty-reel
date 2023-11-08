from flask_restx import Namespace, Resource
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
        if 'file' not in request.files:
            return {'message': 'No file part'}, 400
        file = request.files['file']
        
        if file.filename == '':
            return {'message': 'No selected file'}, 400
        
        if file:
            filename = secure_filename(file.filename)
            video_path = os.path.join("/mnt/c/Users/Brandon/Downloads/", filename)
            file.save(video_path)

            # Upload the file to S3
            s3_client = boto3.client('s3')
            try:
                response = s3_client.upload_file(video_path, 'rekognition-test2', filename)
            except NoCredentialsError:
                return {'message': 'Credentials not available'}, 403
            
            rekognition_client = get_rekognition_client()
            rekognition_response = rekognition_client.start_label_detection(
                Video={
                    'S3Object': {
                        'Bucket': 'rekognition-test2',
                        'Name': filename
                    }
                }
            )
            job_id = rekognition_response['JobId']
            return {'JobId': job_id}, 202

        return {'message': 'Something went wrong'}, 500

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







