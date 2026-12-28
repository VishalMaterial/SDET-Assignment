import pytest

from api_test_helpers import assert_json_response


@pytest.fixture
def auth_token(api_client, auth_credentials, api_response_schemas):
    response = api_client.post("/auth/login", json=auth_credentials)

    assert response.status_code == 200
    data = assert_json_response(response, api_response_schemas["auth_login"])
    assert data["username"] == auth_credentials["username"]

    return data["accessToken"]


def test_login_with_valid_credentials(
    api_client, auth_credentials, api_response_schemas
):
    response = api_client.post("/auth/login", json=auth_credentials)

    assert response.status_code == 200
    data = assert_json_response(response, api_response_schemas["auth_login"])
    assert data["username"] == auth_credentials["username"]


@pytest.mark.parametrize("invalid_case", ["unknown_username", "wrong_password"])
def test_login_with_invalid_credentials(
    api_client, auth_credentials, api_response_schemas, invalid_case
):
    credentials = {
        "username": auth_credentials["username"],
        "password": "invalid-password",
    }
    if invalid_case == "unknown_username":
        credentials["username"] = "unknown-user-987654"

    response = api_client.post("/auth/login", json=credentials)

    assert response.status_code == 400
    data = assert_json_response(response, api_response_schemas["error"])
    assert data["message"]


def test_get_user_details_with_valid_token(
    api_client, auth_token, auth_credentials, api_response_schemas
):
    response = api_client.get(
        "/auth/me",
        headers={"Authorization": f"Bearer {auth_token}"},
    )

    assert response.status_code == 200
    data = assert_json_response(response, api_response_schemas["auth_user"])
    assert data["username"] == auth_credentials["username"]


def test_get_user_details_without_token(api_client, api_response_schemas):
    response = api_client.get("/auth/me")

    assert response.status_code == 401
    data = assert_json_response(response, api_response_schemas["error"])
    assert data["message"]
