import os
import hashlib

from flask import (
    g, current_app
)

from werkzeug.utils import secure_filename

from app.ext.db import db_session
from app.models import Raw
from app.helpers.aws_helpers import upload_to_s3, delete_from_s3
from app.controllers.rekognition_controller import trigger_rekognition, get_rekognition_labels

def hash_file(file, user_id):
    sha256_hash = hashlib.sha256()
    
    file.seek(0)
    for chunk in iter(lambda: file.read(4096), b''):
        sha256_hash.update(chunk)
    file.seek(0)
    
    sha256_hash.update(bytes(user_id))
    return sha256_hash.hexdigest()

def save_file(file):
    user = g.user
    
    hash = hash_file(file, user.user_id)
    existing_raw = Raw.query.filter_by(raw_id=hash).first()
    if existing_raw is not None:
        existing_raw.add()
        db_session.commit()
        return existing_raw
    
    local_dir = os.path.join(current_app.config['UPLOAD_FOLDER'], str(user.user_id))
    if not os.path.exists(local_dir):
        os.makedirs(local_dir)
    
    local_path = os.path.join(local_dir, secure_filename(file.filename))
    new_name = file.filename
    i = 0
    while os.path.exists(local_path):
        i += 1
        filename, ext = os.path.splitext(file.filename)
        new_name = secure_filename(f"{filename}_{i}{ext}")
        local_path = os.path.join(local_dir, new_name)
        
    print("Saving file to:", local_path)
    file.save(local_path)
    
    new_raw = Raw(user=g.user, hash=hash, filepath=local_path, size=os.path.getsize(local_path))
    
    new_raw = set_labels(new_raw)
    
    if new_raw is not None:
        db_session.add(new_raw)
        db_session.commit()
    else:
        if os.path.exists(local_path):
            os.remove(local_path)
        return None
        
    return new_raw

def set_labels(upload):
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
    
    if not isinstance(label_data, list) or len(label_data) == 0:
        return None
    
    upload.labels = label_data
    print("Set tags in database!")
    
    delete_from_s3(s3_filename, s3_bucket_name)
    print("Deleted from S3!")
    
    return upload
        
'''
Returns True if file still exists (counter > 0). 
False if file was deleted (counter == 0)
'''
def delete_file(raw):
    if not raw.remove():
        local_path = raw.filepath
        if os.path.exists(local_path):
            os.remove(local_path)
            
        db_session.delete(raw)
        db_session.commit()
        return False
    
    db_session.commit()
    return True