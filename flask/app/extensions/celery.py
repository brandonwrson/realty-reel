from celery import Celery, Task, shared_task
from flask import Flask

from app.models import Raw
from app.extensions.db import db_session
from app.helpers.aws_helpers import upload_to_s3, delete_from_s3
from app.controllers.rekognition_controller import trigger_rekognition, get_rekognition_labels

celery = None

def celery_init_app(app: Flask) -> Celery:
    global celery
    class FlaskTask(Task):
        def __call__(self, *args: object, **kwargs: object) -> object:
            with app.app_context():
                return self.run(*args, **kwargs)

    celery_app = Celery(app.name, task_cls=FlaskTask)
    celery_app.config_from_object(app.config["CELERY"])
    celery_app.set_default()
    app.extensions["celery"] = celery_app
    
    celery = celery_app
    return celery_app

@shared_task(ignore_result=True)
def set_labels_task(raw_id: str):
    upload = Raw.query.filter_by(raw_id=raw_id).first()

    local_path = upload.filepath
    new_name = upload.filename
    print(f'local_path: {local_path}, new_name: {new_name}.')
    
    print("Uploading to S3...")
    s3_bucket_name = 'rekognition-test2'
    s3_filename = upload_to_s3(local_path, new_name, s3_bucket_name)
    print(f"s3_filename: {s3_filename}")

    print("Starting Rekognition...")
    job_id = trigger_rekognition(s3_bucket_name, s3_filename)
    print(f"job_id: {job_id}")
    
    label_data = get_rekognition_labels(job_id)        
    print("Rekognition complete!")

    if 'Labels' in label_data:
        upload.labels = label_data['Labels']
        upload.set_valid()        
        print("Set tags in database!")
    else: 
        upload.set_failed()
        print("Rekognition failed!")
    
    db_session.commit() 
    
    delete_from_s3(s3_filename, s3_bucket_name)
    print("Deleted from S3!")
    