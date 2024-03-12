import json
import zlib
from datetime import datetime

from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Float, LargeBinary, ARRAY
from sqlalchemy.orm import relationship
from flask_login import UserMixin
from app.ext.db import Base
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
        return json.dumps(self.json())
    
    def json(self):
        return {'user_id' : self.user_id, 'name' : self.name, 'email' : self.email}

class Raw(Base):
    __tablename__ = 'uploads'
    raw_id = Column(String(64), primary_key=True)
    user_id = Column(Integer, ForeignKey('users.user_id'))
    directory = Column(String(120))
    filename = Column(String(120))
    user = relationship('User')
    size = Column(Integer)
    file_type = Column(String(50))
    date_uploaded = Column(DateTime, default=datetime.utcnow)
    _counter = Column(Integer, default=0)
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
        
    @property
    def filepath(self):
        return f"{self.directory}/{self.filename}"
    
    @filepath.setter
    def filepath(self, value):
        self.directory = '/'.join(value.split('/')[:-1])
        self.filename = value.split('/')[-1]
    
    # Increments counter
    def add(self):
        self._counter += 1
    
    # Decrements counter and returns true if counter is still greater than 0
    def remove(self):
        self._counter -= 1
        return self._counter > 0
    
    def __init__(self, hash = None, user=None, filepath=None, size=None):
        if hash is None:
            hash = '0' * 64     
               
        self.raw_id = hash
        self.user = user
        self.filepath = filepath
        self.size = size
        self._counter = 1
        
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
        return json.dumps(self.json())
    
    def json(self):
        return {'raw_id' : self.raw_id, 'counter' : self._counter, 'filepath' : self.filepath, 'user_id' : self.user_id, 'size' : self.size, 'date_uploaded': self.date_uploaded.isoformat()}
    
    def jsonWithLabels(self):
        return {'raw_id' : self.raw_id, 'counter' : self._counter, 'filepath' : self.filepath, 'user_id' : self.user_id, 'size' : self.size, 'date_uploaded': self.date_uploaded.isoformat(), 'labels': self.labels}
 
class Project(Base):
    __tablename__ = 'projects'
    proj_id = Column(Integer, primary_key = True)
    user_id = Column(Integer, ForeignKey('users.user_id'))
    raw_id = Column(String(64), ForeignKey('uploads.raw_id'))
    edited_id = Column(String(64), ForeignKey('uploads.raw_id'))
    img_link = Column(String(120))
    proj_name = Column(String(100))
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
    status = Column(String(1000))
    progress = Column(Integer)


    def __init__(self, user_id, proj_name=None, address1=None, address2=None, city=None, state=None, zip=None, country=None, housetype=None, numbeds=None, numbath=None, sqrfoot=None, rent=None, desc=None, status=None, progress=None):
        self.user_id = user_id
        self.raw_id = None
        self.edited_id = None
        self.proj_name = proj_name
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
        self.img_link = None
        self.status = status
        self.progress = progress

    def __repr__(self):
        return json.dumps(self.json())
        
    def json(self):
        return {'id' : self.proj_id, 'user' : self.user_id, 'raw' : self.raw_id, 'edited' : self.edited_id, 'img_link' : self.img_link, 'name': self.proj_name, 'address1' : self.address1, 'address2' : self.address2, 'city' : self.city,
                 'state' : self.state, 'zip' : self.zip, 'country' : self.country, 'housetype' : self.housetype, 'numbeds' : self.numbeds,
                   'numbath' : self.numbath, 'sqrfoot' : self.sqrfoot, 'rent' : self.rent, 'desc' : self.desc, "status": self.status, "progress": self.progress}

