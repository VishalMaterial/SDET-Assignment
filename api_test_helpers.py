from jsonschema import FormatChecker, validate


def assert_json_response(response, schema):
    content_type = response.headers.get("Content-Type", "")
    assert "application/json" in content_type.lower(), (
        f"Expected a JSON response, got Content-Type: {content_type!r}"
    )

    body = response.json()
    validate(instance=body, schema=schema, format_checker=FormatChecker())
    return body
