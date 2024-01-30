#Create endpoints for adding new entries and interacting with projects

from flask_restx import Resource, fields, reqparse
from app.namespaces import proj_ns

from flask import (
    g, session, make_response, request
)

from app.ext.db import db_session
from app.models import Project
from app.endpoints.auth import load_logged_in_user

@proj_ns.route('/create', methods=['POST'])
@proj_ns.doc(params={'address1' : 'Address Line 1', 'address2' : 'Address Line 2', 'city' : 'City', 'state' : 'State', 'zip' : 'Zip Code',
                      'country' : 'Country', 'housetype' : 'House Type', 'numbeds' : 'Number of beds','numbath' : 'Number of baths',
                        'sqrfoot' : 'Square Footage', 'rent' : 'Rent', 'desc' : 'Description'})
class ProjCreate(Resource):
    def post(self):
        load_logged_in_user() #TODO eventually remove this, should be happening on every request
        userId = session.get('user_id')
        #TODO eventually do some kind of authentication here
        if userId is None:
            userId = 999
            return "Not Authorzied! debug acces permitted", 401
            #return {'message' : 'Not Authorized!'}, 401
        parser = reqparse.RequestParser()
        parser.add_argument('address1', type=str, help='Address Line 1', location='form')
        parser.add_argument('address2', type=str, help='Address Line 2', location='form')
        parser.add_argument('city', type=str, help= 'City', location='form')
        parser.add_argument('state', type=str, help='State', location='form')
        parser.add_argument('zip', type=str, help='Zip Code', location='form')
        parser.add_argument('country', type=str, help='Country', location='form')
        parser.add_argument('housetype', type=str, help='House Type', location='form')
        parser.add_argument('numbeds', type=int, help='Number of beds', location='form')
        parser.add_argument('numbath', type=int, help='Number of baths', location='form')
        parser.add_argument('sqrfoot', type=int, help='Square Footage', location='form')
        parser.add_argument('rent', type=int, help='Rent', location='form')
        parser.add_argument('desc', type=str, help='Description', location='form')
        #TODO find a way to mock form data for testing/swagger purposes
        args = parser.parse_args()
        addr1 = args['address1']
        addr2 = args['address2']
        city = args['city']
        state = args['state']
        zip = args['zip']
        country = args['country']
        housetype = args['housetype']
        numbeds = args['numbeds']
        numbath = args['numbath']
        sqrfoot = args['sqrfoot']
        rent = args['rent']
        desc = args['desc']
        error = None
        project = Project(userId, addr1, addr2, city, state, zip, country, housetype, numbeds, numbath, sqrfoot, rent, desc)
        db_session.add(project)
        db_session.commit()
        if error is None and project is not None:
            return make_response({'message' : 'Success!', 
                            'proj_id' : project.proj_id,
                            'user_id' : project.user_id, #TODO eventually remove this, just for debugging
                            }, 201)
        return {"message" : "Error creating project!"}, 500

@proj_ns.route('/addRaw', methods=['PUT'])
@proj_ns.doc(params={'proj_id' : 'Project ID', 'raw_id' : 'Raw ID'})
class ProjAddRaw(Resource):
    def put(self):
        load_logged_in_user()
        userId = session.get('user_id')
        if userId is None:
            userId = 999
            return {'message' : 'Not Authorized!'}, 401
        parser = reqparse.RequestParser()
        parser.add_argument('proj_id', type=int, help='Project ID', location='args', required=True)
        parser.add_argument('raw_id', type=str, help='Raw ID', location='args', required=True)

        args = parser.parse_args()
        proj_id = args['proj_id']
        raw_id = args['raw_id']
        error = None
        project = Project.query.filter_by(proj_id=proj_id).first()
        if (project is None):
            return {'message' : f'Project {id} not found!'}, 404
        elif(project.user_id != userId):
            return {'message' : 'Not authorized!'}, 401
        else:
            project.raw_id= raw_id
            db_session.commit() 
            return make_response({'message' : 'Success!', 
                            'id' : project.proj_id,
                            'user_id' : project.user_id,
                            'raw_id' : project.raw_id,
                            }, 201)

@proj_ns.route('/update', methods=['PUT'])
@proj_ns.doc(params={'proj_id' : 'Project ID', 'address1' : 'Address Line 1', 'address2' : 'Address Line 2', 'city' : 'City', 'state' : 'State', 'zip' : 'Zip Code',
                      'country' : 'Country', 'housetype' : 'House Type', 'numbeds' : 'Number of beds','numbath' : 'Number of baths',
                        'sqrfoot' : 'Square Footage', 'rent' : 'Rent', 'desc' : 'Description'})
class ProjUpdate(Resource):
    def put(self):
        load_logged_in_user() #TODO eventually remove this, should be happening on every request
        userId = session.get('user_id')
        #TODO eventually do some kind of authentication here
        if userId is None:
            userId = 999
            return {'message' : 'Not Authorized!'}, 401
        parser = reqparse.RequestParser()
        parser.add_argument('proj_id', type=int, help='Project ID', location='args', required=True)
        parser.add_argument('address1', type=str, help='Address Line 1', location='form')
        parser.add_argument('address2', type=str, help='Address Line 2', location='form')
        parser.add_argument('city', type=str, help= 'City', location='form')
        parser.add_argument('state', type=str, help='State', location='form')
        parser.add_argument('zip', type=str, help='Zip Code', location='form')
        parser.add_argument('country', type=str, help='Country', location='form')
        parser.add_argument('housetype', type=str, help='House Type', location='form')
        parser.add_argument('numbeds', type=int, help='Number of beds', location='form')
        parser.add_argument('numbath', type=int, help='Number of baths', location='form')
        parser.add_argument('sqrfoot', type=int, help='Square Footage', location='form')
        parser.add_argument('rent', type=int, help='Rent', location='form')
        parser.add_argument('desc', type=str, help='Description', location='form')
        args = parser.parse_args()
        proj_id = args['proj_id']
        addr1 = args['address1']
        addr2 = args['address2']
        city = args['city']
        state = args['state']
        zip = args['zip']
        country = args['country']
        housetype = args['housetype']
        numbeds = args['numbeds']
        numbath = args['numbath']
        sqrfoot = args['sqrfoot']
        rent = args['rent']
        desc = args['desc']
        error = None
        project = Project.query.filter_by(proj_id=proj_id).first()
        if (project is None):
            return {'message' : f'Project {id} not found!'}, 404
        elif(project.user_id != userId):
            return {'message' : 'Not authorized!'}, 401
        else:
            project.address1 = addr1
            project.address2 = addr2
            project.city = city
            project.state = state
            project.zip = zip
            project.country = country
            project.housetype = housetype
            project.numbeds = numbeds
            project.numbath = numbath
            project.sqrfoot = sqrfoot
            project.rent = rent
            project.desc = desc
            db_session.commit()
            return make_response({'message' : 'Success!', 
                            'id' : project.proj_id,
                            'user_id' : project.user_id, #TODO eventually remove this, just for debugging
                            }, 201)
@proj_ns.route('/get')
@proj_ns.doc(params={'proj_id' : 'Project ID'})
class ProjGetter(Resource):
    def get(self):
        load_logged_in_user() #TODO eventually remove this, should be happening on every request
        #TODO eventually do some kind of authentication here to ensure ownership of project
        proj_id = request.args.get('proj_id') 

        userId = session.get('user_id')
            #TODO eventually do some kind of authentication here
        if userId is None:
            userId = 999
            return {'message' : 'Not Authorized!'}, 401

        project = Project.query.filter_by(proj_id=proj_id).first()
        if (project is None):
            return {'message' : f'Project {proj_id} not found!'}, 404
        elif(project.user_id != userId):
            return {'message' : 'Not authorized!'}, 401
        else:
            return make_response({'message' : 'Success!',
                                'proj_id' : project.proj_id,
                                'user_id' : project.user_id, #TODO eventually remove this, just for debugging
                                'raw_id' : project.raw_id, 
                                'address1' : project.address1,
                                'address2' : project.address2,
                                'city' : project.city,
                                'state' : project.state,
                                'zip' : project.zip,
                                'country' : project.country,
                                'housetype' : project.housetype,
                                'numbeds' : project.numbeds,
                                'numbath' : project.numbath,
                                'sqrfoot' : project.sqrfoot,
                                'rent' : project.rent,
                                'desc' : project.desc}, 200)
        
@proj_ns.route('/delete')
@proj_ns.doc(params={'proj_id' : 'Project ID'})
class ProjDelete(Resource):
    def delete(self):
        load_logged_in_user() #TODO eventually remove this, should be happening on every request
        #TODO eventually do some kind of authentication here to ensure ownership of project
        proj_id = request.args.get('proj_id') 

        userId = session.get('user_id')
            #TODO eventually do some kind of authentication here
        if userId is None:
            userId = 999
            return {'message' : 'Not Authorized!'}, 401

        project = Project.query.filter_by(proj_id=proj_id).first()
        if (project is None):
            return {'message' : f'Project {proj_id} not found!'}, 404
        elif(project.user_id != userId):
            return {'message' : 'Not authorized!'}, 401
        else:
            db_session.delete(project)
            db_session.commit()
            return {'message' : 'Success!'}, 200
        
#Endpoint for getting all projects for a user
@proj_ns.route('/getAll')
class ProjGetAll(Resource):
    def get(self):
        load_logged_in_user() #TODO eventually remove this, should be happening on every request
        userId = session.get('user_id')
            
        if userId is None:
            userId = 999
            return {'message' : 'Not Authorized!'}, 401

        projects = Project.query.filter_by(user_id=userId).all()
        if (projects is None):
            return {'message' : f'No projects found!'}, 404
        else:
            return make_response({'message' : 'Success!', 
                                'projects' : projects.__repr__()}, 200)
        