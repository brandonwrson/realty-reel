import boto3
import time
from flask import current_app
import os
from flask import Flask
from dotenv import load_dotenv
from app.controllers.moviepy_controller import parseJSON, videoEdit


basedir = os.path.abspath(os.path.dirname(__file__))
load_dotenv(os.path.join(basedir, '.env'))

def get_rekognition_client():
    with current_app.app_context():
        if 'REKOGNITION_CLIENT' not in current_app.extensions:
            current_app.extensions['REKOGNITION_CLIENT'] = boto3.client(
                'rekognition',
                aws_access_key_id=os.environ.get('AWS_ACCESS_KEY_ID'),
                aws_secret_access_key=os.environ.get('AWS_SECRET_ACCESS_KEY'),
                region_name=os.environ.get('AWS_DEFAULT_REGION')
            )
        return current_app.extensions['REKOGNITION_CLIENT']

def get_s3_client():
    with current_app.app_context():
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

def get_rekognition_labels(job_id):
    rekognition_client = get_rekognition_client()
    out = {}
    while True:
        response = rekognition_client.get_label_detection(
            JobId=job_id,
            AggregateBy="SEGMENTS",
            SortBy="TIMESTAMP",
        )
        if response['JobStatus'] == 'SUCCEEDED':
            out = {'Labels': response['Labels']}
            break
        elif response['JobStatus'] == 'FAILED':
            out = {'JobStatus': 'FAILED'}, 500
            break
        time.sleep(5)
    return out
