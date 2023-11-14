# Getting Started

## Install Mambaforge

For the flask backend, we will be using the PyPy version of Mambaforge to manage our python environment.

To install mamba, refer to the official [miniforge installation guide](https://github.com/conda-forge/miniforge#mambaforge).

For any Linux:

    wget -O Miniforge3.sh "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge-pypy3-$(uname)-$(uname -m).sh" 
    bash Miniforge3.sh

For any MacOSX:

    curl -fsSLo Miniforge3.sh "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-pypy3-MacOSX-$(uname -m).sh" 
    bash Miniforge3.sh

For Windows dowload and run the [windows installer](https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge-pypy3-Windows-x86_64.exe).


## Create a new environment

Create a new environment `realty-reel` and activate it:

    mamba create -n realty-reel
    mamba activate realty-reel

## Install dependencies

Install the dependencies with the included script:

    . ./requirements.sh

> 💡 Be sure to set your python interpreter to `realty-reel` in your IDE.

## Setup SQLite3

Create/reset the database with the following command:

    flask init-db

## Setup aws config

Create the aws config file with the following:

    mkdir ~/.aws
    nano ~/.aws/credentials

And write to the file:
                                              
    [default]
    region=us-west-2
    aws_access_key_id = <key-id>
    aws_secret_access_key = <secret-key>

## Run the server

Run the backend on `localhost` with the following command:

    flask run

Open the output link in your browser to see the app, the default is [`http://localhost:5000`](http://localhost:5000):

    * Debug mode: off
    WARNING: This is a development server. Do not use it in a production deployment. Use a production WSGI server instead.
    * Running on http://127.0.0.1:5000
    Press CTRL+C to quit

To view the Swagger UI [`http://localhost:5000/swagger-ui`](http://localhost:5000/swagger-ui):

## Debug mode

To run the backend in debug mode, use the `--debug` flag:

    flask run --debug


