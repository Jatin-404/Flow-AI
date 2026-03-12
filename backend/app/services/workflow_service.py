from typing import Any, Dict, List, Optional

from app.domain.schemas.workflow import SimulateResponse, WorkflowGraph


def _find_start_node_id(graph: WorkflowGraph) -> Optional[str]:
    for node in graph.nodes:
        if node.type == "input":
            return node.id
    return graph.nodes[0].id if graph.nodes else None


def simulate_flow(graph: WorkflowGraph, input_data: Dict[str, Any]) -> SimulateResponse:
    outputs: Dict[str, Dict[str, Any]] = {}
    path: List[str] = []

    current_id = _find_start_node_id(graph)
    if current_id is None:
        return SimulateResponse(outputs=outputs, path=path)

    outputs[current_id] = {"received": input_data, "status": "ok"}
    path.append(current_id)

    visited = {current_id}
    edges = graph.edges

    while True:
        next_edge = next((e for e in edges if e.source == current_id), None)
        if next_edge is None:
            break

        current_id = next_edge.target
        if current_id in visited:
            break

        incoming_payload = outputs[next_edge.source]["received"]
        outputs[current_id] = {
            "received_from": next_edge.source,
            "received": incoming_payload,
            "status": "ok",
        }
        path.append(current_id)
        visited.add(current_id)

    return SimulateResponse(outputs=outputs, path=path)
