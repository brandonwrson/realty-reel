# The main file for the backend. This file will be run to start the backend server.
# This file will contain template imports from other modules
import os
from flask import Flask
from flask_restx import Api, Namespace

from app.namespaces import *

import app.endpoints.auth as auth
from app.endpoints.rekognition import rekognition_ns
import app.db as db
import app.clean as clean




def create_app(test_config=None):
    # create and configure the app
    app = Flask(__name__, instance_relative_config=True)
    app.config.from_mapping(
        SECRET_KEY='dev',
        PROPAGATE_EXCEPTIONS=True,
        SQLALCHEMY_DATABASE_URI="sqlite:///instance/realtyreel.db",
        UPLOAD_FOLDER="instance/files/uploads",
    )
    

    api = Api(app, version='1.0', title='RealtyReel API',
        description='The RealtyReel API', doc='/swagger-ui'
    )

    try:
        os.makedirs(app.instance_path)
    except OSError:
        pass
    
    db.init_app(app)
    clean.init_app(app)

    for ns in vars(namespaces).values():
        if isinstance(ns, Namespace):
            api.add_namespace(ns)

    app.before_request(auth.load_logged_in_user)
    api.add_namespace(rekognition_ns)
    # a simple page that says hello
    @app.route('/hello')
    def hello():
        return 'Hello, World!'

    return app
