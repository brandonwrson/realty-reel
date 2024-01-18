import os
import hashlib

from flask import (
    g, current_app
)

from werkzeug.utils import secure_filename

from app.extensions.db import db_session
from app.models import Raw
from app.extensions.celery import set_labels_task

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
        
        if existing_raw.label_status == 'FAILED':
            set_labels_task.delay(hash)
        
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
    db_session.add(new_raw)
    db_session.commit()

    set_labels_task.delay(hash)

    return new_raw
            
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