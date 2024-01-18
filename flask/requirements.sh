echo "Welcome to Realty Reel!"

# mamba activate realty-reel

echo "Update existing packages"

# mamba update --all -y

echo "Installing PyPy 7.3 and Python 3.9"

mamba install pypy=7.3 python=3.9 -y

echo "Installing Flask 2.3 and supporting packages"

mamba install flask=2.3 jsonschema=4.17 flask-restx=1.0 sqlalchemy=2.0 flask-sqlalchemy=3.0 flask_cors=3.0 -y

echo "Installing supporting packages"

mamba install python-dotenv=1.0 requests=2.31 boto3=1.26 simplejson=3.17 -y

echo "Installing testing packages"

mamba install pytest=7.4 coverage=7.2 mutmut=2.4 -y

echo "Installing pip packages"

pip install moviepy==1.0.3
pip install flask_login==0.6.3
pip install celery==5.3.6
pip install redis==5.0.1