import pytest
from jsonschema import validate


def test_get_all_products_with_pagination(api_client):
    response = api_client.get("/products?limit=10&skip=0")

    assert response.status_code == 200
    assert "application/json" in response.headers["Content-Type"]

    data = response.json()

    schema = {
        "type": "object",
        "required": ["products", "total", "skip", "limit"],
        "properties": {
            "products": {"type": "array"},
            "total": {"type": "integer"},
            "skip": {"type": "integer"},
            "limit": {"type": "integer"}
        }
    }

    validate(instance=data, schema=schema)

    assert len(data["products"]) == 10
    assert data["skip"] == 0
    assert data["limit"] == 10

    for product in data["products"]:
        assert isinstance(product["id"], int)
        assert isinstance(product["title"], str)
        assert isinstance(product["price"], (int, float))


def test_get_product_by_valid_id(api_client):
    response = api_client.get("/products/1")

    assert response.status_code == 200
    assert "application/json" in response.headers["Content-Type"]

    data = response.json()

    assert data["id"] == 1
    assert isinstance(data["title"], str)
    assert isinstance(data["price"], (int, float))
    assert data["title"]


def test_get_product_with_invalid_id(api_client):
    response = api_client.get("/products/99999")

    assert response.status_code == 404

    data = response.json()

    assert "message" in data
    assert isinstance(data["message"], str)


def test_search_products(api_client, product_test_data):
    query = product_test_data["search"]["query"]

    response = api_client.get(
        "/products/search",
        params={"q": query}
    )

    assert response.status_code == 200

    data = response.json()

    assert isinstance(data["products"], list)
    assert data["total"] > 0

    for product in data["products"]:
        assert isinstance(product["title"], str)


def test_get_products_with_pagination(api_client, product_test_data):
    pagination = product_test_data["pagination"]

    response = api_client.get(
        "/products",
        params={
            "limit": pagination["limit"],
            "skip": pagination["skip"]
        }
    )

    assert response.status_code == 200

    data = response.json()

    assert data["limit"] == 5
    assert data["skip"] == 10
    assert len(data["products"]) == 5

    product_ids = [product["id"] for product in data["products"]]

    assert len(set(product_ids)) == 5


def test_add_new_product(api_client, product_test_data):
    payload = product_test_data["create_product"]

    response = api_client.post(
        "/products/add",
        json=payload
    )

    assert response.status_code == 201
    assert "application/json" in response.headers["Content-Type"]

    data = response.json()

    assert data["title"] == payload["title"]
    assert data["description"] == payload["description"]
    assert data["price"] == payload["price"]
    assert isinstance(data["id"], int)


def test_update_product(api_client, product_test_data):
    payload = product_test_data["update_product"]

    response = api_client.put(
        "/products/1",
        json=payload
    )

    assert response.status_code == 200

    data = response.json()

    assert data["id"] == 1
    assert data["title"] == payload["title"]
    assert data["price"] == payload["price"]


def test_partially_update_product(api_client, product_test_data):
    payload = product_test_data["patch_product"]

    response = api_client.patch(
        "/products/1",
        json=payload
    )

    assert response.status_code == 200

    data = response.json()

    assert data["id"] == 1
    assert data["title"] == payload["title"]


def test_delete_product(api_client):
    response = api_client.delete("/products/1")

    assert response.status_code == 200

    data = response.json()

    assert data["id"] == 1
    assert data["isDeleted"] is True
    assert "deletedOn" in data
