import pytest

@pytest.fixture()
def user_not_found():
    return {'message' : 'User not found'}

@pytest.fixture()
def single_user():
    user = {'name' : 'test', 'id' : 0}
    return user

@pytest.fixture()
def one_user():
    return [{'name' : 'test', 'id' : 0}]

@pytest.fixture()
def three_users():
    users = [
        {'name' : 'test', 'id' : 0},
        {'name' : 'test2', 'id' : 1},
        {'name' : 'test3', 'id' : 2}
    ]
    return users

@pytest.fixture()
def no_users():
    return {'message' : 'No users found', 'users': []}