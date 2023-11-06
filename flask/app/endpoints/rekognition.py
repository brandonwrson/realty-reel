from flask_restx import Namespace, Resource
from app.controllers.rekognition_controller import get_rekognition_client

rekognition_ns = Namespace('rekognition', description='AWS Rekognition operations')

@rekognition_ns.route('/detect-labels')
class DetectLabelsResource(Resource):
    def get(self):
        rekognition_client = get_rekognition_client()
        bucket_name = "rekognition-test2"
        image_file_name = "housetest.jpg"
        
        response = rekognition_client.detect_labels(
            Image={
                'S3Object': {
                    'Bucket': bucket_name,
                    'Name': image_file_name
                }
            }
        )
        
        return {'labels': response['Labels']}

@rekognition_ns.route('/detect-video-labels')
class DetectVideoLabelsResource(Resource):
    def get(self):
        rekognition_client = get_rekognition_client()
        bucket_name = "rekognition-test2"
        video_file_name = "shorthousevideotest.mp4"        
        response = rekognition_client.start_label_detection(
            Features=["GENERAL_LABELS"],
            Video={
                'S3Object': {
                    'Bucket': bucket_name,
                    'Name': video_file_name
                }
            }
        )
        job_id = response['JobId']
        return {'JobId': job_id}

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







