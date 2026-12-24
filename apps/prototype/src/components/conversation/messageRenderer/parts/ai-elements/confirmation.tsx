"use client";

import * as React from "react";
import { TerminalIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";

export type ConfirmationElementProps = {
  command: string;
  description?: string;
  approvalId?: string;
  onRespond?: (approvalId: string, approved: boolean) => void;
};

export function ConfirmationElement({
  command,
  description = "This command will run in the current project.",
  approvalId,
  onRespond,
}: ConfirmationElementProps) {
  const [decision, setDecision] = React.useState<"requested" | "approved" | "denied">(
    "requested",
  );

  return (
    <Item variant="outline" size="sm">
      <ItemMedia variant="icon">
        <TerminalIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>
          {decision === "requested"
            ? `Run ${command}?`
            : decision === "approved"
              ? "Command approved"
              : "Command denied"}
        </ItemTitle>
        <ItemDescription>{description}</ItemDescription>
      </ItemContent>
      {decision === "requested" ? (
        <ItemActions>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setDecision("denied");
              if (approvalId) onRespond?.(approvalId, false);
            }}
          >
            Deny
          </Button>
          <Button
            size="sm"
            onClick={() => {
              setDecision("approved");
              if (approvalId) onRespond?.(approvalId, true);
            }}
          >
            Approve
          </Button>
        </ItemActions>
      ) : (
        <ItemActions>
          <Badge variant={decision === "approved" ? "secondary" : "outline"}>
            {decision === "approved" ? "Approved" : "Denied"}
          </Badge>
        </ItemActions>
      )}
    </Item>
  );
}
