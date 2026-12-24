import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { readNumber, type DataRecord } from "./utils";

export function ContextElement({ data }: { data: DataRecord }) {
  const used = readNumber(data.used);
  const limit = Math.max(1, readNumber(data.limit, 1));
  const percent = Math.min(100, Math.round((used / limit) * 100));

  return (
    <HoverCard>
      <HoverCardTrigger
        delay={10}
        closeDelay={100}
        render={<Button variant="outline" size="sm" />}
      >
        {percent}% context
      </HoverCardTrigger>
      <HoverCardContent className="flex w-64 flex-col gap-3">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="font-medium">Context</span>
          <span className="text-muted-foreground">
            {used.toLocaleString()} / {limit.toLocaleString()}
          </span>
        </div>
        <Progress value={percent} aria-label="Context used">
          <ProgressLabel>Used</ProgressLabel>
          <ProgressValue />
        </Progress>
      </HoverCardContent>
    </HoverCard>
  );
}
