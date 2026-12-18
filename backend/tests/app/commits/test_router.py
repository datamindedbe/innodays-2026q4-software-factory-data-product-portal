import httpx
import pytest

from app.commits import service as commits_service
from app.commits.router import router
from app.core.auth.auth import get_authenticated_user
from app.settings import settings

ENDPOINT = "/api/v2/commits/authors"


def commit(name: str | None) -> dict:
    return {"commit": {"author": {"name": name}}}


@pytest.fixture
def github(monkeypatch):
    monkeypatch.setattr(settings, "GITHUB_COMMITS_REPOSITORY", "acme/portal")
    monkeypatch.setattr(settings, "GITHUB_COMMITS_TOKEN", None)
    requests: list[httpx.Request] = []
    pages: dict[str, httpx.Response] = {}

    def handler(request: httpx.Request) -> httpx.Response:
        requests.append(request)
        return pages[str(request.url)]

    monkeypatch.setattr(
        commits_service,
        "_http_client",
        lambda token: httpx.Client(
            transport=httpx.MockTransport(handler),
            headers={"Authorization": f"Bearer {token}"} if token else {},
        ),
    )
    return pages, requests


FIRST = "https://api.github.com/repos/acme/portal/commits?per_page=100"
SECOND = "https://api.github.com/repos/acme/portal/commits?per_page=100&page=2"


class TestCommitsRouter:
    def test_get_commit_authors__sorted_by_count_descending(self, client, github):
        pages, _ = github
        pages[FIRST] = httpx.Response(
            200,
            json=[commit("Bob"), commit("Alice"), commit("Alice"), commit("Alice")],
            headers={"Link": f'<{SECOND}>; rel="next"'},
        )
        pages[SECOND] = httpx.Response(200, json=[commit("Bob"), commit("Carol")])

        response = client.get(ENDPOINT)

        assert response.status_code == 200, response.text
        assert response.json() == {
            "authors": [
                {"author": "Alice", "commits": 3},
                {"author": "Bob", "commits": 2},
                {"author": "Carol", "commits": 1},
            ]
        }

    def test_get_commit_authors__sends_token(self, client, github, monkeypatch):
        pages, requests = github
        monkeypatch.setattr(settings, "GITHUB_COMMITS_TOKEN", "secret")
        pages[FIRST] = httpx.Response(200, json=[commit("Alice")])

        assert client.get(ENDPOINT).status_code == 200
        assert requests[0].headers["Authorization"] == "Bearer secret"

    def test_get_commit_authors__missing_author_name(self, client, github):
        pages, _ = github
        pages[FIRST] = httpx.Response(200, json=[commit(None), commit(None)])

        response = client.get(ENDPOINT)

        assert response.json()["authors"] == [{"author": "Unknown", "commits": 2}]

    def test_get_commit_authors__repository_not_configured(self, client, monkeypatch):
        monkeypatch.setattr(settings, "GITHUB_COMMITS_REPOSITORY", "")

        response = client.get(ENDPOINT)

        assert response.status_code == 400
        assert "not configured" in response.json()["detail"]

    def test_get_commit_authors__github_error(self, client, github):
        pages, _ = github
        pages[FIRST] = httpx.Response(404, json={"message": "Not Found"})

        response = client.get(ENDPOINT)

        assert response.status_code == 502

    def test_get_commit_authors__github_unreachable(self, client, github, monkeypatch):
        def fail(request: httpx.Request) -> httpx.Response:
            raise httpx.ConnectError("down")

        monkeypatch.setattr(
            commits_service,
            "_http_client",
            lambda token: httpx.Client(transport=httpx.MockTransport(fail)),
        )

        assert client.get(ENDPOINT).status_code == 502

    def test_get_commit_authors__requires_authenticated_user(self):
        route = next(
            r for r in router.routes if getattr(r, "path", "") == "/v2/commits/authors"
        )
        dependencies = {d.call for d in route.dependant.dependencies}
        assert get_authenticated_user in dependencies
