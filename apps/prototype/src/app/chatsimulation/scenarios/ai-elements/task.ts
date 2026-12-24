import type { AiElementScenario } from "./types";

export const taskScenario: AiElementScenario = {
  id: "task",
  prompt: "Show the current task and its steps.",
  response: "I am inspecting the conversation renderer before splitting its elements.",
  part: {
    kind: "data",
    type: "data-task",
    data: {
      title: "Inspect the conversation UI",
      status: "running",
      duration: "12s",
      description: "Collected the files and components needed for the refactor.",
      steps: [
        { title: "Read the renderer", status: "done" },
        { title: "Inspect the UI primitives", status: "running" },
      ],
    },
  },
};
