import json
from pathlib import Path

import pytest

from api_config import APIClient


@pytest.fixture
def api_client():
    client = APIClient()

    yield client

    client.close()


@pytest.fixture
def product_test_data():
    project_root = Path(__file__).resolve().parent
    data_file = project_root / "test-data" / "api" / "products.json"

    with data_file.open(encoding="utf-8") as file:
        return json.load(file)
