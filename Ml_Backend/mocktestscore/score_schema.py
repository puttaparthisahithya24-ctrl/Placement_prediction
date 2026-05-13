from pydantic import BaseModel


class TestScoreSchema(BaseModel):
    mcq_score: int
    coding_score: int