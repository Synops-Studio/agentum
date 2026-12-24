import type { AiElementScenario } from "./types";

export const stackTraceScenario: AiElementScenario = {
  id: "stack-trace",
  prompt: "Show the error trace from a failed render.",
  response: "The trace identifies where the renderer failed and includes the relevant frames.",
  part: {
    kind: "data",
    type: "data-stack-trace",
    data: {
      error: "TypeError: Cannot read properties of undefined (reading 'name')",
      frameworkFrames: 3,
      frames: [
        { function: "renderFileTreeNode", file: "file-tree.tsx", line: 42 },
        { function: "AiElementRenderer", file: "ai-element-renderer.tsx", line: 68 },
      ],
    },
  },
};
