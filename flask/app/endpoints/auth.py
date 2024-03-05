from flask_restx import Resource
from flask import current_app, redirect, url_for, session, abort, flash, make_response
from flask_login import current_user, login_user, logout_user
from urllib.parse import urlencode
from app.namespaces import auth_ns

import sys
import secrets
import requests

from flask import (
    g, session, request
)

from app.ext.db import db_session
from app.models import User

#Ouath2 set up based on https://blog.miguelgrinberg.com/post/oauth-authentication-with-flask-in-2023
@auth_ns.route('/<provider>')
class Authenticate(Resource):
    #Wrapper to ensure flaskRestx doesn't cause issues with the authenticate route
    def get(self, provider):
        return self.oauth2_authorize(provider)
    def oauth2_authorize(self, provider):

        if not current_user.is_anonymous:
            return print("I was here")#redirect(url_for('index'))

        provider_data = current_app.config['OAUTH2_PROVIDERS'].get(provider)
        if provider_data is None:
            abort(404)

        # generate a random string for the state parameter
        session['oauth2_state'] = secrets.token_urlsafe(16)

        # create a query string with all the OAuth2 parameters

        qs = urlencode({
            'client_id': provider_data['client_id'],
            'redirect_uri': f"http://localhost:5000/api/auth/callback/{provider}",
            'response_type': 'code',
            'scope': ' '.join(provider_data['scopes']),
            'state': session['oauth2_state'],
        })

        # redirect the user to the OAuth2 provider authorization URL
        print(provider_data['authorize_url'] + '?' + qs, file=sys.stderr)
        print("Hallelujia i was here", file=sys.stderr)
        return {'url': provider_data['authorize_url'] + '?' + qs}

@auth_ns.route('/callback/<provider>')
class Callback(Resource):
    #Wrapper to ensure flaskRestx doesn't cause issues with the callback route
    def get(self, provider):
        return self.oauth2_callback(provider)
    
    def oauth2_callback(self, provider):
        if not current_user.is_anonymous:
            return redirect('localhost:19006/')
        
        provider_data = current_app.config['OAUTH2_PROVIDERS'].get(provider)
        if provider_data is None:
            abort(404)

        # if there was an authentication error, flash the error messages and exit
        if 'error' in request.args:
            for k, v in request.args.items():
                if k.startswith('error'):
                    flash(f'{k}: {v}')
            return redirect('localhost:19006/')

        # make sure that the state parameter matches the one we created in the
        # authorization request
        '''
        if request.args['state'] != session.get('oauth2_state'):
            print("It was the state that caused the error", file=sys.stderr)
            print(request.args['state'], file=sys.stderr)
            print(session.get('oauth2_state'), file=sys.stderr)
            abort(401)
        '''
        # make sure that the authorization code is present
        if 'code' not in request.args:
            print("It was the code that caused the error", file=sys.stderr)
            print(request.args, file=sys.stderr)
            abort(401)

        # exchange the authorization code for an access token
        #TODO change redirect_uri to be dynamic
        response = requests.post(provider_data['token_url'], data={
            'client_id': provider_data['client_id'],
            'client_secret': provider_data['client_secret'],
            'code': request.args['code'],
            'grant_type': 'authorization_code',
            'redirect_uri': f"http://localhost:5000/api/auth/callback/{provider}",
        }, headers={'Accept': 'application/json'})
        print(response.json(), file=sys.stderr)
        if response.status_code != 200:
            abort(401)
        oauth2_token = response.json().get('access_token')

        if not oauth2_token:
            abort(401)

        # use the access token to get the user's email address
        response = requests.get(provider_data['userinfo']['url'], headers={
            'Authorization': 'Bearer ' + oauth2_token,
            'Accept': 'application/json',
        })
        if response.status_code != 200:
            abort(401)
        email = provider_data['userinfo']['email'](response.json())

        # find or create the user in the database
        user = User.query.filter_by(email=email).first()
        if user is None:
            user = User(email=email, name=email.split('@')[0])
            db_session.add(user)
            db_session.commit()
        error = None

        if error is None and user is not None:
            session.clear()
            session['user_id'] = user.user_id
            print({'message' : 'Success!', 
                            'name' : user.name,
                            'email' : user.email,
                            'user_id' : user.user_id}, file=sys.stderr)

        # log the user in
        login_user(user, remember=True)
        resp = make_response(redirect('http://localhost:19006/'))
        resp.set_cookie('user_id', str(user.user_id))
        resp.set_cookie('name', user.name)
        resp.set_cookie('email', user.email)
        return resp


def load_logged_in_user():
    user_id = session.get('user_id')

    if user_id is None:
        g.user = None
        #current_user = None
        
        # TODO: remove this once we have a login page
        session['user_id'] = 1
        load_logged_in_user()
        # End of TODO
        
    else:
        g.user = User.query.filter_by(user_id=user_id).first()
        
        # TODO: remove this once we have a login page
        if g.user is None:
            g.user = User(None, None)
            g.user.user_id = 1
            db_session.add(g.user)
        # End of TODO
    
@auth_ns.route('/logout')
class Logout(Resource):
    def get(self):
        session.clear()
        logout_user()
        return {'message' : 'Logged out'}
    
@auth_ns.route('/user')
class GetUser(Resource):
    def get(self):
        load_logged_in_user()
        if current_user.is_authenticated == False:
            return {'message' : 'Not logged in'}
        else:
            return {'name' : current_user.name, 'email' : current_user.email, 'user_id' : current_user.user_id}
'''      
@auth_ns.route('/isAuthenticated')
@auth_ns.doc(params={'user_id' : 'User ID'})
class IsAuthenticated(Resource):
    def get(self):
'''