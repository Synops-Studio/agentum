import { CircleCheckIcon, CircleIcon, ListChecksIcon, ListTodoIcon } from "lucide-react";

import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";
import { readStrings, type DataRecord } from "./utils";

function QueueSection({
  title,
  items,
  completed,
}: {
  title: string;
  items: string[];
  completed?: boolean;
}) {
  if (items.length === 0) return null;
  return (
    <TraceCollapsible defaultOpen={!completed}>
      <TraceCollapsibleTrigger>
        <TraceLine>
          <TraceIcon>
            {completed ? <ListChecksIcon /> : <ListTodoIcon />}
          </TraceIcon>
          <TraceTitle>
            {items.length} {title}
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <Trace>
          {items.map((item) => (
            <TraceLine key={item}>
              <TraceIcon>
                {completed ? <CircleCheckIcon /> : <CircleIcon />}
              </TraceIcon>
              <TraceTitle>{item}</TraceTitle>
            </TraceLine>
          ))}
        </Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  );
}

export function QueueElement({ data }: { data: DataRecord }) {
  return (
    <Trace>
      <QueueSection title="to do" items={readStrings(data.todo)} />
      <QueueSection
        title="completed"
        items={readStrings(data.completed)}
        completed
      />
    </Trace>
  );
}
