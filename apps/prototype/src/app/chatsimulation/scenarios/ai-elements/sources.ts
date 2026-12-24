import type { AiElementScenario } from "./types";

export const sourcesScenario: AiElementScenario = {
  id: "sources",
  prompt: "List the sources used for the answer.",
  response: "Here are the source links consulted for this response.",
  part: {
    kind: "data",
    type: "data-sources",
    data: {
      sources: [
        {
          id: "ai-elements",
          title: "AI Elements",
          url: "https://ui.shadcn.com/docs/ai-elements",
        },
        {
          id: "ai-sdk",
          title: "AI SDK UI Messages",
          url: "https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-message-persistence",
        },
      ],
    },
  },
};
