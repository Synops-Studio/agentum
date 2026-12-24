import type { AiElementScenario } from "./types";

export const confirmationScenario: AiElementScenario = {
  id: "confirmation",
  prompt: "Can the agent run a command that needs my approval?",
  response: "This action needs your approval before it can run.",
  part: {
    kind: "data",
    type: "data-confirmation",
    data: {
      command: "install the project dependencies",
      description: "This will add packages to the current project.",
    },
  },
};
