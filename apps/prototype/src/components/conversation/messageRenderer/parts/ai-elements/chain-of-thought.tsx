import { Fragment } from "react";
import {
  CheckIcon,
  CircleXIcon,
  LoaderCircleIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";
import { TraceStep } from "./trace-step";
import {
  readRecords,
  readStatus,
  readString,
  readStrings,
  type DataRecord,
} from "./utils";

export function ChainOfThoughtElement({ data }: { data: DataRecord }) {
  const steps = readRecords(data.steps);
  const running = steps.some((step) => {
    const status = readStatus(step.status);
    return status === "running" || status === "active";
  });
  const errors = steps.filter((step) => {
    const status = readStatus(step.status);
    return status === "error" || status === "failed";
  }).length;

  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine status={running ? "running" : errors ? "error" : undefined}>
            <TraceIcon>
              {running ? (
                <LoaderCircleIcon className="animate-spin" />
              ) : errors ? (
                <CircleXIcon />
              ) : (
                <CheckIcon />
              )}
            </TraceIcon>
            <TraceTitle>
              {readString(
                data.summary,
                `${running ? "Researching" : "Researched"} in ${steps.length} steps`,
              )}
            </TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted>
          <Trace>
            {steps.map((step, index) => (
              <Fragment key={readString(step.id, `${index}`)}>
                <TraceStep step={step} />
                {readStrings(step.results).length ? (
                  <div className="flex flex-wrap gap-1.5 ps-6">
                    {readStrings(step.results).map((result) => (
                      <Badge key={result} variant="secondary">
                        {result}
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </Fragment>
            ))}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  );
}
