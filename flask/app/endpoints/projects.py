#Create endpoints for adding new entries and interacting with projects

from flask_restx import Resource, reqparse
from app.namespaces import proj_ns
from flasgger import swag_from

from flask import (
    g, session, make_response
)

from app.db import db_session
from app.models import Project, User
@swag_from("swagger.json")
@proj_ns.route('/create', methods=['POST'])
@proj_ns.doc(params={'address1' : 'Address Line 1', 'address2' : 'Address Line 2', 'city' : 'City', 'state' : 'State', 'zip' : 'Zip Code',
                      'country' : 'Country', 'housetype' : 'House Type', 'numbeds' : 'Number of beds','numbath' : 'Number of baths',
                        'sqrfoot' : 'Square Footage', 'rent' : 'Rent', 'desc' : 'Description'})
class Create(Resource):
    def post(self):
        userId = session.get('user_id')
        if userId is None:
            userId = 999
            #return {'message' : 'Not logged in!'}, 401
        parser = reqparse.RequestParser()
        parser.add_argument('address1', type=str, help='Address Line 1', location = 'form')
        parser.add_argument('address2', type=str, help='Address Line 2', location = 'form')
        parser.add_argument('city', type=str, help='City', location = 'form')
        parser.add_argument('state', type=str, help='State', location = 'form')
        parser.add_argument('zip', type=str, help='Zip Code', location = 'form')
        parser.add_argument('country', type=str, help='Country', location = 'form')
        parser.add_argument('housetype', type=str, help='House Type', location = 'form')
        parser.add_argument('numbeds', type=int, help='Number of beds', location = 'form')
        parser.add_argument('numbath', type=int, help='Number of baths', location = 'form')
        parser.add_argument('sqrfoot', type=int, help='Square Footage', location = 'form')
        parser.add_argument('rent', type=float, help='Rent', location = 'form')
        parser.add_argument('desc', type=str, help='Description', location = 'form')
        args = parser.parse_args()

        error = None

        project = Project(userId, args['address1'], args['address2'], args['city'], args['state'], args['zip'], args['country'],
                           args['housetype'], args['numbeds'], args['numbath'], args['sqrfoot'], args['rent'], args['desc'])

        db_session.add(project)
        db_session.commit()

        if error is None and project is not None:
            return make_response({'message' : 'Success!', 
                            'id' : project.id})

        return '{"message" : "Error creating project!"}', 500
'''    
@proj_ns.route('/<int:id>', methods=['GET'])
        '''
@proj_ns.route('/tmp')
class Tmp(Resource):
    def get(self):
        return {'message' : 'Success!'}