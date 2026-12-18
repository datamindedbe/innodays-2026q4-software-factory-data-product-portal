from pydantic import BaseModel


class CommitAuthor(BaseModel):
    author: str
    commits: int


class GetCommitAuthorsResponse(BaseModel):
    authors: list[CommitAuthor]
