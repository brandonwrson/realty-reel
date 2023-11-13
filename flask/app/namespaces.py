from flask_restx import Namespace

auth_ns = Namespace('Authentication', 'Authentication related endpoints', path='/api/auth')


proj_ns = Namespace('Projects', 'Project related endpoints', path='/api/projects')
