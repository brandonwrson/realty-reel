from flask_restx import Resource, reqparse
from app.namespaces import auth_ns

from flask import (
    g, session, make_response
)

from app.db import db_session
from app.models import User
    
@auth_ns.route('/login')
@auth_ns.doc(params={'name' : 'Username', 'email' : 'User Email'})
class Login(Resource):
    
    def get(self):
        parser = reqparse.RequestParser()
        parser.add_argument('name', type=str, help='Username for login')
        parser.add_argument('email', type=str, help='User email')
        args = parser.parse_args()
        name = args['name']
        email = args['email']
        
        error = None

        user = User.query.filter_by(name=name).first()
        if user is None:
            user = User(name, email)
            db_session.add(user)
            db_session.commit()
        
        if error is None and user is not None:
            session.clear()
            session['user_id'] = user.user_id
            return make_response({'message' : 'Success!', 
                            'name' : user.name,
                            'email' : user.email,
                            'id' : user.user_id})
            
        return '{"message" : "Error creating/finding user!"}', 500
        
def load_logged_in_user():
    user_id = session.get('user_id')

    if user_id is None:
        g.user = None
    else:
        g.user = User.query.filter_by(user_id=user_id).first()
        
@auth_ns.route('/logout')
class Logout(Resource):
    def get(self):
        session.clear()
        return {'message' : 'Logged out'}

