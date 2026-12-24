import type { AiElementScenario } from "./types";

export const chainOfThoughtScenario: AiElementScenario = {
  id: "chain-of-thought",
  prompt: "Show the agent's research steps.",
  response: "I compared the renderer structure with the AI Elements examples and mapped the data parts.",
  part: {
    kind: "data",
    type: "data-chain-of-thought",
    data: {
      summary: "Researched in 3 steps",
      steps: [
        { title: "Read the current chat renderer", status: "done" },
        {
          title: "Compare the message patterns",
          description: "AI Elements documentation",
          status: "done",
          results: ["ui.shadcn.com"],
        },
        { title: "Map data parts to renderers", status: "done" },
      ],
    },
  },
};
