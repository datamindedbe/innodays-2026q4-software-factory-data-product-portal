from fastapi import APIRouter

from app.commits.schema_response import GetCommitAuthorsResponse
from app.commits.service import CommitService
from app.core.auth.auth import AuthenticatedUser

router = APIRouter(tags=["Commits"], prefix="/v2/commits")


@router.get("/authors")
def get_commit_authors(_: AuthenticatedUser) -> GetCommitAuthorsResponse:
    return CommitService().get_commit_authors()
