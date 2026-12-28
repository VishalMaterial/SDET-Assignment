
import os

import requests


API_BASE_URL = os.getenv(
    "DUMMYJSON_BASE_URL",
    "https://dummyjson.com"
)

API_TIMEOUT = 15


class APIClient:
    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({
            "Accept": "application/json",
            "Content-Type": "application/json"
        })

    def get(self, endpoint, **kwargs):
        return self.session.get(
            f"{API_BASE_URL}{endpoint}",
            timeout=API_TIMEOUT,
            **kwargs
        )

    def post(self, endpoint, **kwargs):
        return self.session.post(
            f"{API_BASE_URL}{endpoint}",
            timeout=API_TIMEOUT,
            **kwargs
        )

    def put(self, endpoint, **kwargs):
        return self.session.put(
            f"{API_BASE_URL}{endpoint}",
            timeout=API_TIMEOUT,
            **kwargs
        )

    def patch(self, endpoint, **kwargs):
        return self.session.patch(
            f"{API_BASE_URL}{endpoint}",
            timeout=API_TIMEOUT,
            **kwargs
        )

    def delete(self, endpoint, **kwargs):
        return self.session.delete(
            f"{API_BASE_URL}{endpoint}",
            timeout=API_TIMEOUT,
            **kwargs
        )

    def close(self):
        self.session.close()
