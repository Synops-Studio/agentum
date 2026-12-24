import { TerminalIcon } from "lucide-react";

import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";
import { readStatus, readString, traceStatus, type DataRecord } from "./utils";

export function TerminalElement({ data }: { data: DataRecord }) {
  const status = readStatus(data.status);
  const output = readString(data.output);
  const title = `${status === "running" ? "Running" : status === "error" ? "Failed" : "Ran"} ${readString(data.command, "command")}`;

  return (
    <Trace>
      <TraceCollapsible defaultOpen={Boolean(output)}>
        <TraceCollapsibleTrigger>
          <TraceLine status={traceStatus(status)}>
            <TraceIcon>
              <TerminalIcon />
            </TraceIcon>
            <TraceTitle>{title}</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <CodeBlock size="sm" variant={status === "error" ? "destructive" : "default"}>
            <CodeBlockContent wrap className="max-h-64">
              {output}
            </CodeBlockContent>
          </CodeBlock>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  );
}
