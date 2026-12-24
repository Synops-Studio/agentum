import {
  CodeBlock,
  CodeBlockContent,
} from "@/components/ui/code-block";
import {
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";
import { TerminalIcon } from "lucide-react";
import { ConfirmationElement } from "./ai-elements/confirmation";
import type { MessagePart } from "../types";

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : null;
}

export function ToolPart({
  part,
  streaming,
  onApprovalResponse,
}: {
  part: MessagePart;
  streaming: boolean;
  onApprovalResponse?: (approvalId: string, approved: boolean) => void;
}) {
  const input = asRecord(part.input);
  const output = asRecord(part.output);
  const toolName =
    typeof part.toolName === "string"
      ? part.toolName
      : part.type === "dynamic-tool"
        ? "tool"
        : part.type.slice("tool-".length);
  const command =
    typeof input?.command === "string" ? input.command : toolName;
  const stdout =
    typeof output?.stdout === "string"
      ? output.stdout
      : typeof part.output === "string"
        ? part.output
        : output
          ? JSON.stringify(output, null, 2)
          : undefined;
  const failed = part.state === "output-error";

  if (part.state === "approval-requested") {
    const approval = asRecord(part.approval);
    const approvalId =
      typeof approval?.id === "string" ? approval.id : undefined;
    const description =
      typeof approval?.requestReason === "string"
        ? approval.requestReason
        : "This command will run in the current project.";

    return (
      <ConfirmationElement
        command={command}
        description={description}
        approvalId={approvalId}
        onRespond={onApprovalResponse}
      />
    );
  }

  if (part.state === "output-denied") {
    return (
      <TraceLine>
        <TraceIcon>
          <TerminalIcon />
        </TraceIcon>
        <TraceTitle>Denied {command}</TraceTitle>
      </TraceLine>
    );
  }

  if (stdout !== undefined || failed) {
    const result =
      typeof part.errorText === "string" ? part.errorText : stdout ?? "";

    return (
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine status={failed ? "error" : undefined}>
            <TraceIcon>
              <TerminalIcon />
            </TraceIcon>
            <TraceTitle>
              {failed ? "Failed to run" : "Ran"} {command}
            </TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <CodeBlock size="sm">
            <CodeBlockContent wrap className="max-h-64">
              {result}
            </CodeBlockContent>
          </CodeBlock>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    );
  }

  return (
    <TraceLine status={streaming ? "running" : "pending"}>
      <TraceIcon>
        <TerminalIcon />
      </TraceIcon>
      <TraceTitle>
        {streaming ? "Running" : "Waiting"} {command}
      </TraceTitle>
    </TraceLine>
  );
}
