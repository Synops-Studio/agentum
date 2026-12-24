import type { AiElementScenario } from "./types";

export const suggestionScenario: AiElementScenario = {
  id: "suggestion",
  prompt: "What can I ask about this conversation?",
  response: "Choose one of these suggestions to put it in the composer.",
  part: {
    kind: "data",
    type: "data-suggestion",
    data: {
      items: [
        "Show me the plan",
        "Explain the failed test",
        "Open the source list",
      ],
    },
  },
};
