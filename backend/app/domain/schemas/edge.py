from pydantic import BaseModel, Field


class Edge(BaseModel):
    id: str = Field(..., description="Stable edge identifier")
    source: str
    target: str
