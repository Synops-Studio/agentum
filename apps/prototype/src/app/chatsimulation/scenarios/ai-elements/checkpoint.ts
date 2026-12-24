import type { AiElementScenario } from "./types";

export const checkpointScenario: AiElementScenario = {
  id: "checkpoint",
  prompt: "Add a checkpoint before changing the project files.",
  response: "I saved a checkpoint so this conversation can return to this point.",
  part: {
    kind: "data",
    type: "data-checkpoint",
    data: { label: "Before editing project files" },
  },
};
