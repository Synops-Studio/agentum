import type { AiElementScenario } from "./types";

export const subagentScenario: AiElementScenario = {
  id: "subagent",
  prompt: "Show the result of a subagent run.",
  response: "The research subagent finished and returned its findings.",
  part: {
    kind: "data",
    type: "data-subagent",
    data: {
      title: "Ran the documentation subagent",
      model: "GPT-5 · Medium",
      duration: "8s",
      status: "done",
      instructions: "Compare the official patterns with local renderers.",
      tools: [
        { name: "Read docs", title: "Read the pattern pages", status: "done" },
        { name: "Inspect files", title: "Check local message parts", status: "done" },
      ],
      output: "The renderers can use the existing Trace, Item, and Hover Card primitives.",
    },
  },
};
