import click
import pathlib
import shutil

def init_app(app):
    app.cli.add_command(clean_command)

@click.command('clean')
def clean_command():
    """Clear all pycache and testing caches"""
    clear_pycache()
    clear_testing_cache()
    click.echo('Cleared all caches and the database.')
    
def clear_pycache():
    [p.unlink() for p in pathlib.Path('.').rglob('*.py[co]')]
    [p.rmdir() for p in pathlib.Path('.').rglob('__pycache__')]
    
def clear_testing_cache():
    [p.unlink() for p in pathlib.Path('.').rglob('.coverage')]
    [p.unlink() for p in pathlib.Path('.').rglob('.mutmut-cache')]
    shutil.rmtree('.pytest_cache', ignore_errors=True)