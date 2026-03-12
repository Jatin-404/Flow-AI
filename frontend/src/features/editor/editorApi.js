import { postJson } from "../../lib/apiClient.js";

export const simulateFlow = async (graph, inputData) => {
  return postJson("/workflows/simulate", {
    graph,
    input_data: inputData
  });
};