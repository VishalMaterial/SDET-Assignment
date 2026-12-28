import os

import pytest


USERNAME = os.getenv("DUMMYJSON_USERNAME", "emilys")
PASSWORD = os.getenv("DUMMYJSON_PASSWORD", "emilyspass")


@pytest.fixture
def auth_token(api_client):
    response = api_client.post(
        "/auth/login",
        json={
            "username": USERNAME,
            "password": PASSWORD
        }
    )

    assert response.status_code == 200

    data = response.json()

    assert "accessToken" in data
    assert isinstance(data["accessToken"], str)

    return data["accessToken"]


def test_login_with_valid_credentials(api_client):
    response = api_client.post(
        "/auth/login",
        json={
            "username": USERNAME,
            "password": PASSWORD
        }
    )

    assert response.status_code == 200
    assert "application/json" in response.headers["Content-Type"]

    data = response.json()

    assert data["username"] == USERNAME
    assert isinstance(data["id"], int)
    assert isinstance(data["accessToken"], str)
    assert isinstance(data["refreshToken"], str)


@pytest.mark.parametrize(
    "username,password",
    [
        ("invaliduser", "wrongpassword"),
        ("emilys", "wrongpassword")
    ]
)
def test_login_with_invalid_credentials(
    api_client,
    username,
    password
):
    response = api_client.post(
        "/auth/login",
        json={
            "username": username,
            "password": password
        }
    )

    assert response.status_code == 400

    data = response.json()

    assert "message" in data
    assert isinstance(data["message"], str)


def test_get_user_details_with_valid_token(api_client, auth_token):
    response = api_client.get(
        "/auth/me",
        headers={
            "Authorization": f"Bearer {auth_token}"
        }
    )

    assert response.status_code == 200

    data = response.json()

    assert data["username"] == USERNAME
    assert isinstance(data["id"], int)
    assert isinstance(data["email"], str)


def test_get_user_details_without_token(api_client):
    response = api_client.get("/auth/me")

    assert response.status_code == 401

    data = response.json()

    assert "message" in data
    assert isinstance(data["message"], str)
