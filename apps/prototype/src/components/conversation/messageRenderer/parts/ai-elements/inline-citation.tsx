import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { hostname, type CitationSource } from "./utils";

export function InlineCitation({ source }: { source: CitationSource }) {
  const title = source.title || hostname(source.url);

  return (
    <HoverCard>
      <HoverCardTrigger
        delay={10}
        closeDelay={100}
        render={
          <Button
            variant="secondary"
            size="xs"
            className="mx-0.5 inline-flex align-baseline font-normal"
          />
        }
      >
        {title}
      </HoverCardTrigger>
      <HoverCardContent className="flex w-64 flex-col gap-1">
        <div className="font-medium">{title}</div>
        <a href={source.url} target="_blank" rel="noreferrer">
          {hostname(source.url)}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </HoverCardContent>
    </HoverCard>
  );
}
