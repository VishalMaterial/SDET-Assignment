from api_test_helpers import assert_json_response


def test_get_products_first_page(api_client, product_test_data, api_response_schemas):
    pagination = product_test_data["first_page"]
    response = api_client.get(
        "/products",
        params={"limit": pagination["limit"], "skip": pagination["skip"]},
    )

    assert response.status_code == 200
    data = assert_json_response(response, api_response_schemas["products_page"])
    assert data["limit"] == pagination["limit"]
    assert data["skip"] == pagination["skip"]
    assert len(data["products"]) == pagination["limit"]
    assert data["total"] >= data["skip"] + len(data["products"])


def test_get_product_by_valid_id(api_client, api_response_schemas):
    response = api_client.get("/products/1")

    assert response.status_code == 200
    data = assert_json_response(response, api_response_schemas["product"])
    assert data["id"] == 1


def test_get_product_with_invalid_id(api_client, api_response_schemas):
    response = api_client.get("/products/99999")

    assert response.status_code == 404
    data = assert_json_response(response, api_response_schemas["error"])
    assert data["message"]


def test_search_products(api_client, product_test_data, api_response_schemas):
    query = product_test_data["search"]["query"]
    response = api_client.get("/products/search", params={"q": query})

    assert response.status_code == 200
    data = assert_json_response(response, api_response_schemas["products_page"])
    assert data["total"] > 0
    assert all(product["title"] for product in data["products"])


def test_get_products_with_pagination(
    api_client, product_test_data, api_response_schemas
):
    pagination = product_test_data["pagination"]
    response = api_client.get(
        "/products",
        params={"limit": pagination["limit"], "skip": pagination["skip"]},
    )

    assert response.status_code == 200
    data = assert_json_response(response, api_response_schemas["products_page"])
    assert data["limit"] == pagination["limit"]
    assert data["skip"] == pagination["skip"]
    assert len(data["products"]) == pagination["limit"]

    product_ids = [product["id"] for product in data["products"]]
    assert len(set(product_ids)) == len(product_ids)


def test_add_new_product(api_client, product_test_data, api_response_schemas):
    payload = product_test_data["create_product"]
    response = api_client.post("/products/add", json=payload)

    assert response.status_code == 201
    data = assert_json_response(response, api_response_schemas["created_product"])
    assert data["title"] == payload["title"]
    assert data["description"] == payload["description"]
    assert data["price"] == payload["price"]


def test_update_product(api_client, product_test_data, api_response_schemas):
    payload = product_test_data["update_product"]
    response = api_client.put("/products/1", json=payload)

    assert response.status_code == 200
    data = assert_json_response(response, api_response_schemas["updated_product"])
    assert data["title"] == payload["title"]
    assert data["price"] == payload["price"]


def test_partially_update_product(
    api_client, product_test_data, api_response_schemas
):
    payload = product_test_data["patch_product"]
    response = api_client.patch("/products/1", json=payload)

    assert response.status_code == 200
    data = assert_json_response(response, api_response_schemas["patched_product"])
    assert data["title"] == payload["title"]


def test_delete_product(api_client, api_response_schemas):
    response = api_client.delete("/products/1")

    assert response.status_code == 200
    data = assert_json_response(response, api_response_schemas["deleted_product"])
