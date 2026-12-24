import { BotIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";
import {
  readRecords,
  readStatus,
  readString,
  statusIcon,
  traceStatus,
  type DataRecord,
} from "./utils";

export function SubagentElement({ data }: { data: DataRecord }) {
  const state = readStatus(data.status);
  const tools = readRecords(data.tools);
  const instructions = readString(data.instructions);
  const output = readString(data.output);

  return (
    <Trace>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine status={traceStatus(state)}>
            <TraceIcon>
              <BotIcon />
            </TraceIcon>
            <TraceTitle>{readString(data.title, "Ran the subagent")}</TraceTitle>
            {readString(data.duration) ? (
              <TraceDescription>{readString(data.duration)}</TraceDescription>
            ) : null}
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {readString(data.model) ? (
              <Badge variant="secondary">{readString(data.model)}</Badge>
            ) : null}
            {tools.map((tool, index) => (
              <Badge key={readString(tool.id, `${index}`)} variant="outline">
                {readString(tool.name, "Tool")}
              </Badge>
            ))}
          </div>
          {instructions ? <p>{instructions}</p> : null}
          {tools.length ? (
            <Trace>
              {tools.map((tool, index) => (
                <TraceLine
                  key={readString(tool.id, `${index}`)}
                  status={traceStatus(readStatus(tool.status))}
                >
                  <TraceIcon>{statusIcon(readStatus(tool.status))}</TraceIcon>
                  <TraceTitle>{readString(tool.title, "Ran a tool")}</TraceTitle>
                </TraceLine>
              ))}
            </Trace>
          ) : null}
          {output ? <p>{output}</p> : null}
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  );
}
