from collections import Counter

import httpx
from fastapi import HTTPException, status

from app.commits.schema_response import CommitAuthor, GetCommitAuthorsResponse
from app.settings import settings

GITHUB_API_URL = "https://api.github.com"
PAGE_SIZE = 100
UNKNOWN_AUTHOR = "Unknown"
REQUEST_TIMEOUT_SECONDS = 30


class CommitService:
    def get_commit_authors(self) -> GetCommitAuthorsResponse:
        repository = settings.GITHUB_COMMITS_REPOSITORY
        if not repository:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="The GitHub repository for commits is not configured",
            )

        counts: Counter[str] = Counter()
        try:
            with _http_client(settings.GITHUB_COMMITS_TOKEN) as client:
                url: str | None = (
                    f"{GITHUB_API_URL}/repos/{repository}/commits?per_page={PAGE_SIZE}"
                )
                while url:
                    response = client.get(url)
                    response.raise_for_status()
                    for item in response.json():
                        name = item["commit"]["author"]["name"]
                        counts[name or UNKNOWN_AUTHOR] += 1
                    url = response.links.get("next", {}).get("url")
        except httpx.HTTPError as e:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail="Could not fetch commits from GitHub",
            ) from e

        return GetCommitAuthorsResponse(
            authors=[
                CommitAuthor(author=author, commits=commits)
                for author, commits in sorted(
                    counts.items(), key=lambda entry: (-entry[1], entry[0])
                )
            ]
        )


def _http_client(token: str | None) -> httpx.Client:
    headers = {"Accept": "application/vnd.github+json"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    return httpx.Client(headers=headers, timeout=REQUEST_TIMEOUT_SECONDS)
