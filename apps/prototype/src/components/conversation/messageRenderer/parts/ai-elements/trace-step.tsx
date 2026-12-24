import {
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";
import {
  readStatus,
  readString,
  statusIcon,
  traceStatus,
  type DataRecord,
} from "./utils";

export function TraceStep({ step }: { step: DataRecord }) {
  const status = readStatus(step.status);
  const details = readString(step.description);

  return (
    <TraceLine status={traceStatus(status)}>
      <TraceIcon>{statusIcon(status)}</TraceIcon>
      <TraceTitle>{readString(step.title, "Step")}</TraceTitle>
      {details ? <TraceDescription>{details}</TraceDescription> : null}
    </TraceLine>
  );
}
