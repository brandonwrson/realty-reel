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
@proj_ns.doc(params={'proj_name' : 'Project Name', 'address1' : 'Address Line 1', 'address2' : 'Address Line 2', 'city' : 'City', 'state' : 'State', 'zip' : 'Zip Code',
                      'country' : 'Country', 'housetype' : 'House Type', 'numbeds' : 'Number of beds','numbath' : 'Number of baths',
                        'sqrfoot' : 'Square Footage', 'rent' : 'Rent', 'desc' : 'Description', 'status': 'Status', 'progress': 'Progress'})
class ProjCreate(Resource):
    def post(self):
        user = g.user
        userId = user.user_id

        #TODO eventually do some kind of authentication here
        if userId is None:
            userId = 999
            return "Not Authorzied! debug acces permitted", 401
            #return {'message' : 'Not Authorized!'}, 401
        parser = reqparse.RequestParser()
        parser.add_argument('proj_name', type=str, help='Project Name')
        parser.add_argument('address1', type=str, help='Address Line 1')
        parser.add_argument('address2', type=str, help='Address Line 2')
        parser.add_argument('city', type=str, help= 'City')
        parser.add_argument('state', type=str, help='State')
        parser.add_argument('zip', type=str, help='Zip Code')
        parser.add_argument('country', type=str, help='Country')
        parser.add_argument('housetype', type=str, help='House Type')
        parser.add_argument('numbeds', type=int, help='Number of beds')
        parser.add_argument('numbath', type=int, help='Number of baths')
        parser.add_argument('sqrfoot', type=int, help='Square Footage')
        parser.add_argument('rent', type=int, help='Rent')
        parser.add_argument('desc', type=str, help='Description')
        parser.add_argument('status', type=str, help='Status')
        parser.add_argument('progress', type=int, help='Progress')
        #TODO find a way to mock form data for testing/swagger purposes
        args = parser.parse_args()
        proj_name = args['proj_name']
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
        status = args['status']
        progress = args['progress']
        error = None
        project = Project(userId, proj_name, addr1, addr2, city, state, zip, country, housetype, numbeds, numbath, sqrfoot, rent, desc, "Processing", 0)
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
        user = g.user
        userId = user.user_id
        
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
@proj_ns.doc(params={'proj_id' : 'Project ID', 'img_link' : 'Image Link', 'proj_name' : 'Project Name', 'address1' : 'Address Line 1', 'address2' : 'Address Line 2', 'city' : 'City', 'state' : 'State', 'zip' : 'Zip Code',
                      'country' : 'Country', 'housetype' : 'House Type', 'numbeds' : 'Number of beds','numbath' : 'Number of baths',
                        'sqrfoot' : 'Square Footage', 'rent' : 'Rent', 'desc' : 'Description', 'status': 'Status', 'progress': 'Progress'})
class ProjUpdate(Resource):
    def put(self):
        user = g.user
        userId = user.user_id
        
        #TODO eventually do some kind of authentication here
        if userId is None:
            userId = 999
            return {'message' : 'Not Authorized!'}, 401
        parser = reqparse.RequestParser()
        parser.add_argument('proj_id', type=int, help='Project ID', location='args', required=True)
        parser.add_argument('img_link', type=str, help='Image Link')
        parser.add_argument('proj_name', type=str, help='Project Name')
        parser.add_argument('address1', type=str, help='Address Line 1')
        parser.add_argument('address2', type=str, help='Address Line 2')
        parser.add_argument('city', type=str, help= 'City')
        parser.add_argument('state', type=str, help='State')
        parser.add_argument('zip', type=str, help='Zip Code')
        parser.add_argument('country', type=str, help='Country')
        parser.add_argument('housetype', type=str, help='House Type')
        parser.add_argument('numbeds', type=int, help='Number of beds')
        parser.add_argument('numbath', type=int, help='Number of baths')
        parser.add_argument('sqrfoot', type=int, help='Square Footage')
        parser.add_argument('rent', type=int, help='Rent')
        parser.add_argument('desc', type=str, help='Description')
        parser.add_argument('status', type=str, help='Status')
        parser.add_argument('progress', type=str, help='Progress')
        args = parser.parse_args()
        
        proj_id = args['proj_id']
        project = Project.query.filter_by(proj_id=proj_id).first()
        
        if (project is None):
            return {'message' : f'Project {id} not found!'}, 404
        elif(project.user_id != userId):
            return {'message' : 'Not authorized!'}, 401
        else:
            # Update only the fields that are present in the request
            for field in ['proj_name', 'address1', 'address2', 'city', 'state', 'zip', 'country', 'housetype',
                          'numbeds', 'numbath', 'sqrfoot', 'rent', 'desc', 'status', 'progress']:
                if field in args and args[field] is not None:
                    setattr(project, field, args[field])
            db_session.commit()
            return make_response({'message' : 'Success!', 
                            'id' : project.proj_id,
                            'user_id' : project.user_id, #TODO eventually remove this, just for debugging
                            }, 201)
@proj_ns.route('/get')
@proj_ns.doc(params={'proj_id' : 'Project ID'})
class ProjGetter(Resource):
    def get(self):
        user = g.user
        userId = user.user_id
    
        proj_id = request.args.get('proj_id') 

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
                                'edited_id' : project.edited_id,
                                'img_link' : project.img_link,
                                'proj_name': project.proj_name,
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
                                'desc' : project.desc,
                                'status' : project.status,
                                'progress' : project.progress }, 200)
        
@proj_ns.route('/delete')
@proj_ns.doc(params={'proj_id' : 'Project ID'})
class ProjDelete(Resource):
    def delete(self):
        user = g.user
        userId = user.user_id
        proj_id = request.args.get('proj_id') 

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
        user = g.user
        userId = user.user_id
            
        if userId is None:
            userId = 999
            return {'message' : 'Not Authorized!'}, 401

        projects = Project.query.filter_by(user_id=userId).all()
        if (projects is None):
            return {'message' : f'No projects found!'}, 404
        else:
            return make_response({'message' : 'Success!', 
                                'projects' : projects.__repr__()}, 200)
        