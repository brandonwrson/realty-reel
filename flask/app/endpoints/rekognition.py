from flask_restx import Resource
from app.controllers.moviepy_controller import edit_video
from app.controllers.file_controller import set_labels
from app.models import Raw

from app.ext.db import db_session


from app.namespaces import rekognition_ns

@rekognition_ns.route('/get-video-labels/<raw_id>')
class GetVideoLabelsResource(Resource):
    def get(self, raw_id):
        upload = Raw.query.filter_by(raw_id=raw_id).first()
        if upload is None:
            return {'message': 'Error raw_id not found'}, 404
        out = upload.labels
        
        return out, 200
    
@rekognition_ns.route('/force-new-labels/<raw_id>')
class GetVideoLabelsResource(Resource):
    def get(self, raw_id):
        upload = Raw.query.filter_by(raw_id=raw_id).first()
        set_labels(upload)
        db_session.commit()
        
        out = upload.labels
        
        return {"labels" : out},  200
    
    
from app.namespaces import edit_ns
@edit_ns.route('/edit-video/<raw_id>')
class GetVideoLabelsResource(Resource):
    def get(self, raw_id):
        upload = Raw.query.filter_by(raw_id=raw_id).first()
        if upload is None:
            return {'message': 'Error raw_id not found'}, 404
        
        edit_video(upload) # THIS BREAKS STUFF, WHY IS THIS HERE DEPRICATED?
        
        out = {'message': 'Video edited successfully'}
        
        return out, 200








