from fastapi import APIRouter

from app.domain.schemas.workflow import SimulateRequest, SimulateResponse
from app.services.workflow_service import simulate_flow

router = APIRouter()


@router.post("/workflows/simulate", response_model=SimulateResponse)
def simulate_workflow(payload: SimulateRequest) -> SimulateResponse:
    return simulate_flow(payload.graph, payload.input_data)