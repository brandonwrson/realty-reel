import json
import zlib
from datetime import datetime

from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Float, LargeBinary
from sqlalchemy.orm import relationship
from flask_login import UserMixin
from app.db import Base
from app.helpers.extensions import VIDEO_EXT, IMAGE_EXT, GIF_EXT

#id is not user_id for the sake of flask-login
class User(Base, UserMixin):
    __tablename__ = 'users'
    user_id = Column(Integer, primary_key=True)
    name = Column(String(50))
    email = Column(String(120))
    
    @property
    def id(self):
        return self.user_id

    def __init__(self, name=None, email=None):
        self.name = name
        self.email = email

    def __repr__(self):
        return json.dumps({'user_id' : self.user_id, 'name' : self.name, 'email' : self.email})
    
    def json(self):
        return {'user_id' : self.user_id, 'name' : self.name, 'email' : self.email}

class Raw(Base):
    __tablename__ = 'uploads'
    raw_id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.user_id'))
    filepath = Column(String(120), unique=True)
    user = relationship('User')
    size = Column(Integer)
    file_type = Column(String(50))
    date_uploaded = Column(DateTime, default=datetime.utcnow)
    _compressed_labels = Column(LargeBinary)
    
    @property
    def labels(self):
        if self._compressed_labels:
            decompressed = zlib.decompress(self._compressed_labels)
            return json.loads(decompressed)
        return None

    @labels.setter
    def labels(self, value):
        serialized = json.dumps(value)
        self._compressed_labels = zlib.compress(serialized.encode())
    
    def __init__(self, user=None, filepath=None, size=None):
        self.user = user
        self.filepath = filepath
        self.size = size
        
        file_ext = filepath.split('.')[-1].lower()
        if file_ext in VIDEO_EXT:
            self.file_type = 'video'
        elif file_ext in IMAGE_EXT:
            self.file_type = 'image'
        elif file_ext in GIF_EXT:
            self.file_type = 'gif'
        else:
            self.file_type = 'other'

    def __repr__(self):
        return json.dumps({'raw_id' : self.raw_id, 'filepath' : self.filepath, 'user_id' : self.user_id, 'size' : self.size, 'date_uploaded': self.date_uploaded.isoformat()})
    
    def json(self):
        return {'raw_id' : self.raw_id, 'filepath' : self.filepath, 'user_id' : self.user_id, 'size' : self.size, 'date_uploaded': self.date_uploaded.isoformat()}
    
    def jsonWithLabels(self):
        return {'raw_id' : self.raw_id, 'filepath' : self.filepath, 'user_id' : self.user_id, 'size' : self.size, 'date_uploaded': self.date_uploaded.isoformat(), 'labels': self.labels}
 
class Project(Base):
    __tablename__ = 'projects'
    proj_id = Column(Integer, primary_key = True)
    user_id = Column(Integer, ForeignKey('users.user_id'))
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
        return json.dumps({'id' : self.proj_id, 'user' : self.user, 'address1' : self.address1, 'address2' : self.address2, 'city' : self.city,
                 'state' : self.state, 'zip' : self.zip, 'country' : self.country, 'housetype' : self.housetype, 'numbeds' : self.numbeds,
                   'numbath' : self.numbath, 'sqrfoot' : self.sqrfoot, 'rent' : self.rent, 'desc' : self.desc})
        
    def json(self):
        return {'id' : self.proj_id, 'user' : self.user, 'address1' : self.address1, 'address2' : self.address2, 'city' : self.city,
                 'state' : self.state, 'zip' : self.zip, 'country' : self.country, 'housetype' : self.housetype, 'numbeds' : self.numbeds,
                   'numbath' : self.numbath, 'sqrfoot' : self.sqrfoot, 'rent' : self.rent, 'desc' : self.desc}

