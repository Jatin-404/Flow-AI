from typing import Any, Dict, List

from pydantic import BaseModel, Field

from app.domain.schemas.edge import Edge
from app.domain.schemas.nodes import Node


class WorkflowGraph(BaseModel):
    nodes: List[Node]
    edges: List[Edge]


class SimulateRequest(BaseModel):
    graph: WorkflowGraph
    input_data: Dict[str, Any] = Field(default_factory=dict)


class SimulateResponse(BaseModel):
    outputs: Dict[str, Dict[str, Any]]
    path: List[str]
