from flask_restx import Resource, reqparse
from app.namespaces import auth_ns

from flask import (
    g, session, Response
)

from app.db import get_db
    
@auth_ns.route('/login')
@auth_ns.doc(params={'username' : 'Username for login'})
class Login(Resource):
    
    def get(self):
        parser = reqparse.RequestParser()
        parser.add_argument('username', type=str, help='Username for login')
        args = parser.parse_args()
        username = args['username']
        
        db = get_db()
        error = None

        user = db.execute(
            "INSERT OR IGNORE INTO user (username) VALUES (?)",
            (username,),
        )
        db.commit()
        user = db.execute(
                    'SELECT * FROM user WHERE username = ?', 
                    (username,),
                ).fetchone()
        
        if error is None and user is not None:
            session.clear()
            session['user_id'] = user['id']
            return Response({'message' : 'Success!', 
                            'username' : user['username'],
                            'user_id' : user['id']}
                            , status=200, mimetype='application/json')
            
        return Response({'message' : 'Error!'}
                        , status=500, mimetype='application/json')
        
def load_logged_in_user():
    user_id = session.get('user_id')

    if user_id is None:
        g.user = None
    else:
        g.user = get_db().execute(
            'SELECT * FROM user WHERE id = ?', (user_id,)
        ).fetchone()
        
@auth_ns.route('/logout')
class Logout(Resource):
    def get(self):
        session.clear()
        return {'message' : 'Logged out'}

