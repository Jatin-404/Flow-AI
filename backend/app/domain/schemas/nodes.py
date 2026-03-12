from typing import Any, Dict, Literal

from pydantic import BaseModel, Field


class Node(BaseModel):
    id: str = Field(..., description="Stable node identifier")
    type: Literal["input", "transform", "output"]
    label: str
    data: Dict[str, Any] = Field(default_factory=dict)
