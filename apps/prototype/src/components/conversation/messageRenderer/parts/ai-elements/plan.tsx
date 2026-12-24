import { RouteIcon } from "lucide-react";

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
import { TraceStep } from "./trace-step";
import { readRecords, readStatus, readString, type DataRecord } from "./utils";

export function PlanElement({ data }: { data: DataRecord }) {
  const steps = readRecords(data.steps);
  const done = steps.filter((step) => {
    const status = readStatus(step.status);
    return status === "done" || status === "complete" || status === "completed";
  }).length;
  const running = steps.some((step) => {
    const status = readStatus(step.status);
    return status === "running" || status === "active";
  });

  return (
    <Trace>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine status={running ? "running" : undefined}>
            <TraceIcon>
              <RouteIcon />
            </TraceIcon>
            <TraceTitle>{readString(data.title, "Plan")}</TraceTitle>
            <TraceDescription>
              {done} of {steps.length} done
            </TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted>
          <Trace>
            {steps.map((step, index) => (
              <TraceStep key={readString(step.id, `${index}`)} step={step} />
            ))}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  );
}
