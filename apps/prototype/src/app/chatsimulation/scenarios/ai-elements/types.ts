export type AiElementScenario = {
  id: string;
  prompt: string;
  response: string;
  part:
    | {
        kind: "data";
        type: `data-${string}`;
        data: Record<string, unknown>;
      }
    | {
        kind: "source-url";
        source: { sourceId: string; url: string; title?: string };
      };
};
