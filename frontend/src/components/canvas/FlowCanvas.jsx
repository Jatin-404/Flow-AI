import { useMemo, useState } from "react";

import EdgeLine from "./EdgeLine.jsx";
import NodeCard from "./NodeCard.jsx";
import { simulateFlow } from "../../features/editor/editorApi.js";
import { createPhaseOneGraph } from "../../features/editor/editorTypes.js";

const FlowCanvas = () => {
  const graph = useMemo(() => createPhaseOneGraph(), []);
  const [result, setResult] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = async () => {
    setIsRunning(true);
    try {
      const payload = { message: "Hello from Node A" };
      const response = await simulateFlow(graph, payload);
      setResult(response);
    } catch (error) {
      setResult({ error: error.message || "Failed to run flow" });
    } finally {
      setIsRunning(false);
    }
  };

  const [nodeA, nodeB] = graph.nodes;

  return (
    <section className="canvas-shell">
      <div className="canvas-header">
        <div>
          <h2>Visual Flow</h2>
          <p>Two hardcoded nodes with a backend round-trip.</p>
        </div>
        <button className="primary-button" onClick={handleRun} disabled={isRunning}>
          {isRunning ? "Running..." : "Run Flow"}
        </button>
      </div>

      <div className="canvas-stage">
        <NodeCard node={nodeA} />
        <NodeCard node={nodeB} />
        <EdgeLine from={nodeA.position} to={nodeB.position} />
      </div>

      <div className="canvas-panel">
        <h3>Flow Output</h3>
        {result ? (
          <pre>{JSON.stringify(result, null, 2)}</pre>
        ) : (
          <p>Click "Run Flow" to simulate data movement.</p>
        )}
      </div>
    </section>
  );
};

export default FlowCanvas;