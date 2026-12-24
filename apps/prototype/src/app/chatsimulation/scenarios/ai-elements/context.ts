import type { AiElementScenario } from "./types";

export const contextScenario: AiElementScenario = {
  id: "context",
  prompt: "How much of the context window has this conversation used?",
  response: "The context indicator shows the current usage and the available limit.",
  part: {
    kind: "data",
    type: "data-context",
    data: { used: 48200, limit: 128000 },
  },
};
