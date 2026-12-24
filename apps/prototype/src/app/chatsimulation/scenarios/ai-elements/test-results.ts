import type { AiElementScenario } from "./types";

export const testResultsScenario: AiElementScenario = {
  id: "test-results",
  prompt: "Show the results of a test run.",
  response: "The test report includes a failed build check and passing renderer checks.",
  part: {
    kind: "data",
    type: "data-test-results",
    data: {
      title: "Simulated 4 tests, 1 failed",
      passed: 3,
      failed: 1,
      suites: [
        {
          name: "Renderer checks",
          tests: [
            { name: "Renders data parts", status: "passed" },
            { name: "Shows source links", status: "passed" },
          ],
        },
        {
          name: "Command checks",
          tests: [
            {
              name: "Build completes",
              status: "failed",
              error: "Build stopped: missing environment variable.",
            },
            { name: "Typecheck completes", status: "passed" },
          ],
        },
      ],
    },
  },
};
