import type { AiElementScenario } from "./types";

export const planScenario: AiElementScenario = {
  id: "plan",
  prompt: "What is the plan for this change?",
  response: "I will work through these steps and keep the progress visible.",
  part: {
    kind: "data",
    type: "data-plan",
    data: {
      title: "Update the chat renderer",
      steps: [
        { title: "Inspect the current component structure", status: "done" },
        { title: "Split each AI element into its own file", status: "running" },
        { title: "Create a separate scenario for every element", status: "pending" },
      ],
    },
  },
};
