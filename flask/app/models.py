import json
from sqlalchemy import Column, Integer, String, ForeignKey, Float
from app.db import Base

class User(Base):
    __tablename__ = 'users'
    id = Column(Integer, primary_key=True)
    name = Column(String(50), unique=True)
    email = Column(String(120), unique=True)

    def __init__(self, name=None, email=None):
        self.name = name
        self.email = email

    def __repr__(self):
        return {'id' : self.id, 'name' : self.name, 'email' : self.email}
 
class Project(Base):
    __tablename__ = 'projects'
    id = Column(Integer, primary_key = True)
    user = Column(Integer, ForeignKey('users.id'))
    address1 = Column(String(46))
    address2 = Column(String(46))
    city = Column(String(50))
    state = Column(String(50))
    zip = Column(String(50))
    country = Column(String(50))
    housetype = Column(String(50))
    numbeds = Column(Integer)
    numbath = Column(Integer)
    sqrfoot = Column(Integer)
    rent = Column(Float)
    desc = Column(String(1000))


    def __init__(self, user, address1=None, address2=None, city=None, state=None, zip=None, country=None, housetype=None, numbeds=None, numbath=None, sqrfoot=None, rent=None, desc=None):
        self.user = user
        self.address1 = address1
        self.address2 = address2
        self.city = city
        self.state = state
        self.zip = zip
        self.country = country
        self.housetype = housetype
        self.numbeds = numbeds
        self.numbath = numbath
        self.sqrfoot = sqrfoot
        self.rent = rent
        self.desc = desc

    def __repr__(self):
        return json.dumps({'id' : self.id, 'user' : self.user, 'address1' : self.address1, 'address2' : self.address2, 'city' : self.city,
                 'state' : self.state, 'zip' : self.zip, 'country' : self.country, 'housetype' : self.housetype, 'numbeds' : self.numbeds,
                   'numbath' : self.numbath, 'sqrfoot' : self.sqrfoot, 'rent' : self.rent, 'desc' : self.desc})



    
