import type { AiElementScenario } from "./types";

export const terminalScenario: AiElementScenario = {
  id: "terminal",
  prompt: "Show a terminal command and its output.",
  response: "The renderer ran a command and captured its output.",
  part: {
    kind: "data",
    type: "data-terminal",
    data: {
      command: "pnpm run render-demo",
      status: "done",
      output: "Simulating renderer events...\nAll demo parts emitted.",
    },
  },
};
