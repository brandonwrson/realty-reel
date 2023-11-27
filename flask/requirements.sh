echo "Welcome to Realty Reel!"

# mamba activate realty-reel

echo "Update existing packages"

# mamba update --all -y

echo "Installing PyPy 7.3 and Python 3.9"

mamba install pypy=7.3 python=3.9 -y

echo "Installing Flask 2.3"

mamba install flask=2.3 -y

echo "Installing supporting packages"

mamba install flask-restx=1.0 -y
mamba install python-dotenv=1.0 -y
mamba install sqlalchemy=2.0 -y
mamba install flask-sqlalchemy=3.0 -y
mamba install flask-login=0.6 -y
mamba install requests=2.3 -y
mamba install boto3=1.2 -y

echo "Installing testing packages"

mamba install pytest=7.4 -y
mamba install coverage=7.2 -y
mamba install mutmut=2.4 -y

echo "Installing pip packages"
pip install Flask-Login==0.6.3