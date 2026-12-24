import type { AiElementScenario } from "./types";

export const inlineCitationScenario: AiElementScenario = {
  id: "inline-citation",
  prompt: "What documentation did you use for this answer?",
  response: "I used the [AI Elements] documentation to check the component pattern.",
  part: {
    kind: "source-url",
    source: {
      sourceId: "ai-elements",
      title: "AI Elements",
      url: "https://ui.shadcn.com/docs/ai-elements",
    },
  },
};
