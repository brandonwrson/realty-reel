from flask_restx import Namespace

auth_ns = Namespace('Authentication', 'Authentication related endpoints', path='/api/auth')
upload_ns = Namespace('Uploads', 'Uploaded Content related endpoints', path='/api/raw')
proj_ns = Namespace('Projects', 'Project related endpoints', path='/api/projects')
rekognition_ns = Namespace('rekognition', description='AWS Rekognition operations', path='/api/rekognition')
