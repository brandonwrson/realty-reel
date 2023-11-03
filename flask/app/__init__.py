# The main file for the backend. This file will be run to start the backend server.
# This file will contain template imports from other modules
import os

from flask import Flask
from flask_restx import Api
from flasgger import Swagger, LazyString, LazyJSONEncoder
from flasgger import swag_from
from app.namespaces import *

import app.endpoints.auth as auth
import app.endpoints.projects as projects

import app.db as db
import app.clean as clean
from app.config.swagger import swagger_config, swagger_template




def create_app(test_config=None):
    # create and configure the app
    app = Flask(__name__, instance_relative_config=True)
    app.config.from_mapping(
        SECRET_KEY='dev',
        PROPAGATE_EXCEPTIONS=True,
        SQLALCHEMY_DATABASE_URI="sqlite:///instance/realtyreel.db",
    )
    
    swagger = Swagger(app, config=swagger_config, template=swagger_template)

    api = Api(app, version='1.0', title='RealtyReel API',
        description='The RealtyReel API', doc='/swagger-ui'
    )

    try:
        os.makedirs(app.instance_path)
    except OSError:
        pass
    
    db.init_app(app)
    clean.init_app(app)

    api.add_namespace(auth_ns)
    api.add_namespace(proj_ns)
    app.before_request(auth.load_logged_in_user)
    
    # a simple page that says hello
    @app.route('/hello')
    def hello():
        return 'Hello, World!'

    return app
