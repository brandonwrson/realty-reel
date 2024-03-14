import boto3
import time
from flask import current_app
import os
from flask import Flask
from dotenv import load_dotenv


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

def upload_to_s3(bucket_name, object_filename, image):
    s3_client = get_s3_client()
    s3_client.put_object(Bucket=bucket_name, Key=object_filename, Body=image)

def get_rekognition_labels(job_id):
    rekognition_client = get_rekognition_client()
    out = []
    next_token = ''
    while True:
        response = rekognition_client.get_label_detection(
            JobId=job_id,
            AggregateBy="SEGMENTS",
            SortBy="TIMESTAMP",
            MaxResults=500,
            NextToken=next_token,
        )
        if response['JobStatus'] == 'SUCCEEDED':
            out.extend(response['Labels'])
            print(f'Added {len(response["Labels"])} labels. Total: {len(out)}')
            
            next_token = response.get('NextToken', '')
            if len(next_token) == 0:
                break
            else:
                continue
                        
        elif response['JobStatus'] == 'FAILED':
            print(f'Rekognition failed')
            return {'JobStatus': 'FAILED'}, 500     

        time.sleep(5)
    return out
