import { CircleXIcon } from "lucide-react";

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
import { readNumber, readRecords, readString, type DataRecord } from "./utils";

export function StackTraceElement({ data }: { data: DataRecord }) {
  const error = readString(data.error, "Tool failed");
  const frames = readRecords(data.frames);
  const raw = readString(data.stack);

  return (
    <Trace>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceIcon>
              <CircleXIcon />
            </TraceIcon>
            <TraceTitle>Failed: {error}</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          {frames.length ? (
            <div className="flex flex-col gap-2 rounded-md bg-muted p-3 font-mono text-xs">
              <p className="text-destructive">{error}</p>
              <ol className="space-y-1">
                {frames.map((frame, index) => {
                  const file = readString(frame.file, "unknown");
                  const line = readNumber(frame.line);
                  const fn = readString(frame.function, "anonymous");
                  const href = readString(frame.href);
                  return (
                    <li key={`${file}:${line}:${index}`}>
                      <span>at {fn} </span>
                      {href ? (
                        <a
                          href={href}
                          className="text-primary underline underline-offset-2"
                        >
                          ({file}:{line})
                        </a>
                      ) : (
                        <span className="text-muted-foreground">
                          ({file}:{line})
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
              {readNumber(data.frameworkFrames) > 0 ? (
                <p className="text-muted-foreground">
                  {readNumber(data.frameworkFrames)} framework frames
                </p>
              ) : null}
            </div>
          ) : (
            <CodeBlock size="sm" variant="destructive">
              <CodeBlockContent wrap className="max-h-64">
                {raw || error}
              </CodeBlockContent>
            </CodeBlock>
          )}
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  );
}
