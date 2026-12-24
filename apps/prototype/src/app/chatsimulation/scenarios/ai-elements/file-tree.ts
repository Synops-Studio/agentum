import type { AiElementScenario } from "./types";

export const fileTreeScenario: AiElementScenario = {
  id: "file-tree",
  prompt: "Show me which files changed.",
  response: "These are the files the agent changed in this task.",
  part: {
    kind: "data",
    type: "data-file-tree",
    data: {
      nodes: [
        {
          name: "src",
          path: "src",
          type: "folder",
          children: [
            {
              name: "components",
              path: "src/components",
              type: "folder",
              children: [
                {
                  name: "message-renderer.tsx",
                  path: "src/components/message-renderer.tsx",
                  type: "file",
                },
              ],
            },
            {
              name: "scenario.ts",
              path: "src/scenario.ts",
              type: "file",
            },
          ],
        },
      ],
    },
  },
};
