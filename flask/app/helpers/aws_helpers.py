from app.controllers.rekognition_controller import get_s3_client


# Upload a file to a S3 bucket from application context
def upload_to_s3(local_path, filename, bucket_name):
    s3_client = get_s3_client()
    s3_filename = filename
    s3_client.upload_file(local_path, bucket_name, s3_filename)
    return s3_filename