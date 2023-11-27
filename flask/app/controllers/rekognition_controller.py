import boto3
import time
from flask import current_app
import os
from flask import Flask
from dotenv import load_dotenv
from app.controllers.moviepy_controller import parseJSON, videoEdit
from app.models import Raw


basedir = os.path.abspath(os.path.dirname(__file__))
load_dotenv(os.path.join(basedir, '.env'))

def get_rekognition_client():
    if 'REKOGNITION_CLIENT' not in current_app.extensions:
        current_app.extensions['REKOGNITION_CLIENT'] = boto3.client(
            'rekognition',
            aws_access_key_id=os.environ.get('AWS_ACCESS_KEY_ID'),
            aws_secret_access_key=os.environ.get('AWS_SECRET_ACCESS_KEY'),
            region_name=os.environ.get('AWS_DEFAULT_REGION')
        )
    return current_app.extensions['REKOGNITION_CLIENT']

def get_s3_client():
    if 'S3_CLIENT' not in current_app.extensions:
        current_app.extensions['S3_CLIENT'] = boto3.client(
            's3',
            aws_access_key_id=os.environ.get('AWS_ACCESS_KEY_ID'),
            aws_secret_access_key=os.environ.get('AWS_SECRET_ACCESS_KEY'),
            region_name=os.environ.get('AWS_DEFAULT_REGION')
        )
    return current_app.extensions['S3_CLIENT']

def trigger_rekognition(bucket_name, s3_filename):
    rekognition_client = get_rekognition_client()
    rekognition_response = rekognition_client.start_label_detection(
        Video={'S3Object': {'Bucket': bucket_name, 'Name': s3_filename}}
    )
    return rekognition_response['JobId']

def get_rekognition_labels(raw_id):
    # rekognition_client = get_rekognition_client()
    # while True:
    #     response = rekognition_client.get_label_detection(
    #         JobId=job_id,
    #         AggregateBy="SEGMENTS",
    #         SortBy="TIMESTAMP",
    #     )
    #     if response['JobStatus'] == 'SUCCEEDED':
    #         # Call another function on success
    #         # another_function(response['Labels'])

    #         # Parses JSON; returns list of label, timestamp1, timestamp2
    #         clips = parseJSON(response, "")

    #         # Basic video edit function
    #         videoEdit(clips)

    #         return {'Labels': response['Labels']}
    #     elif response['JobStatus'] == 'FAILED':
    #         return {'JobStatus': 'FAILED'}, 500
    #     time.sleep(5)
    upload = Raw.query.filter_by(raw_id=raw_id).first()
    clips = parseJSON(upload.labels, "")
    videoEdit(clips)
    return {'Labels': upload.labels}
