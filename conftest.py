import json
import os
from pathlib import Path

import pytest

from api_config import APIClient


@pytest.fixture
def api_client():
    client = APIClient()

    yield client

    client.close()


@pytest.fixture(scope="session")
def auth_credentials():
    credentials = {
        "username": os.getenv("DUMMYJSON_USERNAME"),
        "password": os.getenv("DUMMYJSON_PASSWORD"),
    }

    missing = [name for name, value in credentials.items() if not value]
    if missing:
        pytest.fail(
            "Set DUMMYJSON_USERNAME and DUMMYJSON_PASSWORD in .env or the shell environment.",
            pytrace=False,
        )

    return credentials


@pytest.fixture
def product_test_data():
    project_root = Path(__file__).resolve().parent
    data_file = project_root / "test-data" / "api" / "products.json"

    with data_file.open(encoding="utf-8") as file:
        return json.load(file)


@pytest.fixture(scope="session")
def api_response_schemas():
    project_root = Path(__file__).resolve().parent
    schema_file = project_root / "test-data" / "api" / "schemas.json"

    with schema_file.open(encoding="utf-8") as file:
        return json.load(file)
