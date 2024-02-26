
from flask import Blueprint, request, jsonify
from app.models import Project
from app.ext.db import db_session

project_blueprint = Blueprint('project', __name__, url_prefix='/projects')

def update_project(proj_id, user_id, download_link, **kwargs):
    project = Project.query.filter_by(proj_id=proj_id).first()
    if project is None:
        return {'message': f'Project {proj_id} not found!'}, 404
    if project.user_id != user_id:
        return {'message': 'Not authorized!'}, 401
    
    project.downloadLink = download_link  # Update the download link
    for key, value in kwargs.items():
        if hasattr(project, key):
            setattr(project, key, value)
    db_session.commit()
    return {'message': 'Success!', 'id': project.proj_id, 'user_id': project.user_id}, 201
