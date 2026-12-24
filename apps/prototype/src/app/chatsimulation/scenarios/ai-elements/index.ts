import { chainOfThoughtScenario } from "./chain-of-thought";
import { checkpointScenario } from "./checkpoint";
import { confirmationScenario } from "./confirmation";
import { contextScenario } from "./context";
import { fileTreeScenario } from "./file-tree";
import { inlineCitationScenario } from "./inline-citation";
import { planScenario } from "./plan";
import { queueScenario } from "./queue";
import { sourcesScenario } from "./sources";
import { stackTraceScenario } from "./stack-trace";
import { subagentScenario } from "./subagent";
import { taskScenario } from "./task";
import { terminalScenario } from "./terminal";
import { testResultsScenario } from "./test-results";
import { suggestionScenario } from "./suggestion";

export type { AiElementScenario } from "./types";

export const aiElementScenarios = [
  chainOfThoughtScenario,
  checkpointScenario,
  confirmationScenario,
  contextScenario,
  fileTreeScenario,
  inlineCitationScenario,
  planScenario,
  queueScenario,
  sourcesScenario,
  stackTraceScenario,
  subagentScenario,
  taskScenario,
  terminalScenario,
  testResultsScenario,
  suggestionScenario,
];
