from os import environ
def getAllConfig(app):
    app.config.from_mapping(
        SECRET_KEY='dev',
        PROPAGATE_EXCEPTIONS=True,
        SQLALCHEMY_DATABASE_URI="sqlite:///instance/realtyreel.db",
        UPLOAD_FOLDER="instance/files/uploads",
        EDITED_FOLDER="instance/files/edited"
    )

    app.config['GOOGLE_CLIENT_ID'] = environ.get('GOOGLE_CLIENT_ID')
    app.config['GOOGLE_CLIENT_SECRET'] = environ.get('GOOGLE_CLIENT_SECRET')
    app.config['ADMIN_EMAILS'] = environ.get('ADMIN_EMAILS')

    app.config['OAUTH2_PROVIDERS'] = {
        # Google OAuth 2.0 documentation:
        # https://developers.google.com/identity/protocols/oauth2/web-server#httprest
        'google': {
            'client_id': environ.get('GOOGLE_CLIENT_ID'),
            'client_secret': environ.get('GOOGLE_CLIENT_SECRET'),
            'authorize_url': 'https://accounts.google.com/o/oauth2/auth',
            'token_url': 'https://accounts.google.com/o/oauth2/token',
            'userinfo': {
                'url': 'https://www.googleapis.com/oauth2/v3/userinfo',
                'email': lambda json: json['email'],
            },
            'scopes': ['https://www.googleapis.com/auth/userinfo.email'],
        },
    }
    
    app.config['CELERY']= {
        
        'broker_url': 'redis://localhost',
        'result_backend': 'redis://localhost',
        'task_ignore_result': True,
    }


