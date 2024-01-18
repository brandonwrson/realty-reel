# The main file for the backend. This file will be run to start the backend server.
# This file will contain template imports from other modules
import os
from flask import Flask, render_template, current_app
from flask_restx import Api, Namespace
from flask_login import LoginManager

import app.namespaces as namespaces
import app.endpoints.auth as auth
import app.endpoints.rekognition as rekognition
import app.endpoints.upload as upload
import app.endpoints.projects as projects
import app.endpoints.execute as execute
from app.models import User
from app.config.config import getAllConfig

import app.extensions.db as db
import app.extensions.clean as clean
from app.extensions.celery import celery_init_app, celery

import sys

from flask_cors import CORS

def create_app(test_config=None) -> Flask:
    # create and configure the app
    app = Flask(__name__, instance_relative_config=True)
    
    # Enable CORS for the entire app
    CORS(app)
    
    getAllConfig(app)

    login = LoginManager()
    login.init_app(app)

    @login.user_loader
    def load_user(id):
        return User.query.filter_by(user_id=id).first()
    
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

    app.config.from_prefixed_env()
    celery_init_app(app)

    #temp route for OAuth2 testing
    @app.route('/index')
    def index():
        return render_template('index.html')
    
    # a simple page that says hello
    @app.route('/hello')
    def hello():
        return "Hello, World!"

    app.app_context().push()
    
    return app
