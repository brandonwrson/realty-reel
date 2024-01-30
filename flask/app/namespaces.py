from flask_restx import Namespace

exec_ns = Namespace('Execute', description='Single Video Edit operation', path='/api/execute')
auth_ns = Namespace('Authentication', 'Authentication related endpoints', path='/api/auth')
upload_ns = Namespace('Uploads', 'Uploaded Content related endpoints', path='/api/raw')
proj_ns = Namespace('Projects', 'Project related endpoints', path='/api/projects')
rekognition_ns = Namespace('Rekognition', description='AWS Rekognition operations', path='/api/rekognition')
edit_ns = Namespace('Edit', description='Video Edit operations', path='/api/edit')
openai_ns = Namespace('openai', description='OpenAI related operations', path='/api/openai')