import boto3
from flask import current_app
import os
def get_rekognition_client():
    if 'REKOGNITION_CLIENT' not in current_app.extensions:
        current_app.extensions['REKOGNITION_CLIENT'] = boto3.client(
            'rekognition',
            aws_access_key_id=os.environ.get('AWS_ACCESS_KEY_ID'),
            aws_secret_access_key=os.environ.get('AWS_SECRET_ACCESS_KEY'),
            region_name=os.environ.get('AWS_DEFAULT_REGION')
        )
    return current_app.extensions['REKOGNITION_CLIENT']
