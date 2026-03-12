export const createPhaseOneGraph = () => {
  const nodes = [
    {
      id: "node-a",
      type: "input",
      label: "Trigger",
      position: { x: 60, y: 60 },
      data: { description: "Hardcoded input" }
    },
    {
      id: "node-b",
      type: "output",
      label: "Logger",
      position: { x: 360, y: 180 },
      data: { description: "Hardcoded output" }
    }
  ];

  const edges = [
    {
      id: "edge-a-b",
      source: "node-a",
      target: "node-b"
    }
  ];

  return { nodes, edges };
};