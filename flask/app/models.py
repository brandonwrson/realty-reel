from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db import Base
from app.helpers.extensions import VIDEO_EXT, IMAGE_EXT, GIF_EXT

class User(Base):
    __tablename__ = 'users'
    id = Column(Integer, primary_key=True)
    name = Column(String(50), unique=True)
    email = Column(String(120))

    def __init__(self, name=None, email=None):
        self.name = name
        self.email = email

    def __repr__(self):
        return {'id' : self.id, 'name' : self.name, 'email' : self.email}
    
class Raw(Base):
    __tablename__ = 'uploads'
    id = Column(Integer, primary_key=True)
    filepath = Column(String(120), unique=True)
    user_id = Column(Integer, ForeignKey('users.id'))  # Foreign key to User model
    user = relationship('User')
    size = Column(Integer)
    fileType = Column(String(50))
    
    def __init__(self, user=None, filepath=None, size=None):
        self.user = user
        self.filepath = filepath
        self.size = size
        
        file_ext = filepath.split('.')[-1].lower()
        if file_ext in VIDEO_EXT:
            self.fileType = 'video'
        elif file_ext in IMAGE_EXT:
            self.fileType = 'image'
        elif file_ext in GIF_EXT:
            self.fileType = 'gif'
        else:
            self.fileType = 'other'
        
    def __repr__(self):
        return {'id' : self.id, 'filepath' : self.filepath, 'user' : self.user, 'size' : self.size}