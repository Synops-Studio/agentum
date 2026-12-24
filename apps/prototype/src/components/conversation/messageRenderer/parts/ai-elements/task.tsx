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
import {
  readRecords,
  readStatus,
  readString,
  statusIcon,
  traceStatus,
  type DataRecord,
} from "./utils";

export function TaskElement({ data }: { data: DataRecord }) {
  const status = readStatus(data.status);
  const steps = readRecords(data.steps);
  const description = readString(data.description);

  return (
    <Trace>
      <TraceCollapsible defaultOpen={status === "running" || status === "active"}>
        <TraceCollapsibleTrigger>
          <TraceLine status={traceStatus(status)}>
            <TraceIcon>{statusIcon(status)}</TraceIcon>
            <TraceTitle>{readString(data.title, "Task")}</TraceTitle>
            {readString(data.duration) ? (
              <TraceDescription>{readString(data.duration)}</TraceDescription>
            ) : null}
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted>
          {description ? <p className="mb-2">{description}</p> : null}
          {steps.length ? (
            <Trace>
              {steps.map((step, index) => (
                <TraceStep key={readString(step.id, `${index}`)} step={step} />
              ))}
            </Trace>
          ) : null}
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  );
}
