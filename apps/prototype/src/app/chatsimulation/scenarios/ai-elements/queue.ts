import type { AiElementScenario } from "./types";

export const queueScenario: AiElementScenario = {
  id: "queue",
  prompt: "Show what is left in the agent's queue.",
  response: "The queue separates completed work from the remaining steps.",
  part: {
    kind: "data",
    type: "data-queue",
    data: {
      completed: ["Review the renderer", "Create the element components"],
      todo: ["Add independent scenarios", "Review the final structure"],
    },
  },
};
