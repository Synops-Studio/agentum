import { ChainOfThoughtElement } from "./chain-of-thought";
import { CheckpointElement } from "./checkpoint";
import { ConfirmationElement } from "./confirmation";
import { ContextElement } from "./context";
import { FileTreeElement } from "./file-tree";
import { PlanElement } from "./plan";
import { QueueElement } from "./queue";
import { SourcesElement } from "./sources";
import { StackTraceElement } from "./stack-trace";
import { SubagentElement } from "./subagent";
import { SuggestionElement } from "./suggestion";
import { TaskElement } from "./task";
import { TerminalElement } from "./terminal";
import { TestResultsElement } from "./test-results";
import { readData, readString, type AgentElementHandlers } from "./utils";
import type { MessagePart } from "../../types";

export type AiElementRendererProps = {
  part: MessagePart;
  messageId: string;
  handlers?: AgentElementHandlers;
};

export function AiElementRenderer({
  part,
  messageId,
  handlers,
}: AiElementRendererProps) {
  const data = readData(part);

  switch (part.type) {
    case "data-checkpoint":
      return (
        <CheckpointElement
          data={data}
          messageId={messageId}
          onRestore={handlers?.onRestoreCheckpoint}
        />
      );
    case "data-confirmation":
      return (
        <ConfirmationElement
          command={readString(data.command, "this action")}
          description={readString(data.description)}
        />
      );
    case "data-context":
      return <ContextElement data={data} />;
    case "data-file-tree":
      return <FileTreeElement data={data} />;
    case "data-chain-of-thought":
      return <ChainOfThoughtElement data={data} />;
    case "data-plan":
      return <PlanElement data={data} />;
    case "data-queue":
      return <QueueElement data={data} />;
    case "data-sources":
      return <SourcesElement data={data} />;
    case "data-stack-trace":
      return <StackTraceElement data={data} />;
    case "data-subagent":
      return <SubagentElement data={data} />;
    case "data-task":
      return <TaskElement data={data} />;
    case "data-terminal":
      return <TerminalElement data={data} />;
    case "data-test-results":
      return <TestResultsElement data={data} />;
    case "data-suggestion":
      return (
        <SuggestionElement
          data={data}
          onSelect={handlers?.onSuggestionSelect}
        />
      );
    default:
      return null;
  }
}
