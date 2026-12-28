import os

import requests
from dotenv import load_dotenv


load_dotenv()

API_BASE_URL = os.getenv("DUMMYJSON_BASE_URL", "https://dummyjson.com").rstrip("/")
API_TIMEOUT = float(os.getenv("DUMMYJSON_TIMEOUT", "15"))


class APIClient:
    def __init__(self, base_url=API_BASE_URL):
        self.base_url = base_url.rstrip("/")
        self.session = requests.Session()
        self.session.headers.update({"Accept": "application/json"})

    def _url(self, endpoint):
        return f"{self.base_url}/{endpoint.lstrip('/')}"

    def request(self, method, endpoint, **kwargs):
        kwargs.setdefault("timeout", API_TIMEOUT)
        return self.session.request(method, self._url(endpoint), **kwargs)

    def get(self, endpoint, **kwargs):
        return self.request("GET", endpoint, **kwargs)

    def post(self, endpoint, **kwargs):
        return self.request("POST", endpoint, **kwargs)

    def put(self, endpoint, **kwargs):
        return self.request("PUT", endpoint, **kwargs)

    def patch(self, endpoint, **kwargs):
        return self.request("PATCH", endpoint, **kwargs)

    def delete(self, endpoint, **kwargs):
        return self.request("DELETE", endpoint, **kwargs)

    def close(self):
        self.session.close()
