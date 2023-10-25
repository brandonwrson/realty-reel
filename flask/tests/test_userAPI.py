import pytest
from fixtures.fix_app import client
import fixtures.fix_userAPI as fix_userAPI

def test_post_user_success(client):
    response = client.post("/api/users/test")
    assert response.status_code == 200 and response.data == fix_userAPI.single_user
    
def test_get_user_success(client):
    client.post("/api/users/test")
    response = client.get("/api/users/test")
    assert response.status_code == 200 and response.data == fix_userAPI.single_user
    
def test_get_user_failure(client):
    response = client.get("/api/users/test2")
    assert response.status_code == 404 and response.data == {'message' : 'User not found'}
    
def test_get_all_users_success(client):
    client.post("/api/users/test")
    client.post("/api/users/test2")
    client.post("/api/users/test3")
    response = client.get("/api/users/all")
    assert response.status_code == 200 and response.data['users'] == fix_userAPI.three_users