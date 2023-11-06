import json
from datetime import datetime

from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship

from app.db import Base
from app.helpers.extensions import VIDEO_EXT, IMAGE_EXT, GIF_EXT

class User(Base):
    __tablename__ = 'users'
    user_id = Column(Integer, primary_key=True)
    name = Column(String(50), unique=True)
    email = Column(String(120))

    def __init__(self, name=None, email=None):
        self.name = name
        self.email = email

    def __repr__(self):
        return json.dumps({'id' : self.user_id, 'name' : self.name, 'email' : self.email})

class Raw(Base):
    __tablename__ = 'uploads'
    raw_id = Column(Integer, primary_key=True)
    filepath = Column(String(120), unique=True)
    user_id = Column(Integer, ForeignKey('users.user_id'))
    user = relationship('User')
    size = Column(Integer)
    file_type = Column(String(50))
    date_uploaded = Column(DateTime, default=datetime.utcnow)
    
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
