from flask_restx import Namespace

auth_ns = Namespace('Authentication', 'Authentication related endpoints', path='/api/auth')
