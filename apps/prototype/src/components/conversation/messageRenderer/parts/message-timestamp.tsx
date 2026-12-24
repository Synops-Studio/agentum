"use client";

import * as React from "react";
import { Check, Clock } from "lucide-react";

import type { ConversationMessage } from "../../types";
import type { MessageDeliveryStatus } from "../types";

function parseTimestamp(value: unknown): Date | null {
  if (!(value instanceof Date) && typeof value !== "string" && typeof value !== "number") {
    return null;
  }

  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function getMessageTimestamp(message: ConversationMessage) {
  const metadata =
    typeof message.metadata === "object" && message.metadata !== null
      ? (message.metadata as Record<string, unknown>)
      : undefined;

  return (
    parseTimestamp(message.createdAt) ??
    parseTimestamp(metadata?.createdAt) ??
    parseTimestamp(metadata?.sentAt) ??
    parseTimestamp(metadata?.timestamp)
  );
}

function DoubleCheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 shrink-0"
      aria-hidden="true"
    >
      <path d="m2 12 5 5 10-11" />
      <path d="m8 12 5 5 10-11" />
    </svg>
  );
}

function DeliveryStatusIcon({ status }: { status: MessageDeliveryStatus }) {
  if (status === "sending") {
    return (
      <Clock
        className="size-4 shrink-0"
        strokeWidth={2}
        aria-hidden="true"
      />
    );
  }

  if (status === "read") return <DoubleCheckIcon />;

  return (
    <Check
      className="size-4 shrink-0"
      strokeWidth={2}
      aria-hidden="true"
    />
  );
}

export function useMessageTimestamp(message: ConversationMessage) {
  const providedTimestamp = getMessageTimestamp(message);
  const [fallbackTimestamp, setFallbackTimestamp] = React.useState<Date | null>(
    null,
  );

  React.useEffect(() => {
    if (!providedTimestamp) {
      setFallbackTimestamp(new Date());
    }
  }, [message.id, providedTimestamp?.getTime()]);

  return providedTimestamp ?? fallbackTimestamp;
}

export function MessageTimestamp({
  value,
  align = "end",
  className,
  deliveryStatus,
}: {
  value: Date | null;
  align?: "start" | "end";
  className?: string;
  deliveryStatus?: MessageDeliveryStatus;
}) {
  return (
    <time
      dateTime={value?.toISOString()}
      className={`block min-h-4 text-[11px] leading-4 text-muted-foreground/80 ${
        align === "end" ? "text-right" : "text-left"
      } ${className ?? ""}`}
    >
      <span className="inline-flex items-center justify-end gap-1.5">
        <span>
          {value
            ? new Intl.DateTimeFormat(undefined, {
                hour: "numeric",
                minute: "2-digit",
              }).format(value)
            : "\u00a0"}
        </span>
        {deliveryStatus ? (
          <span
            aria-label={deliveryStatus}
            title={deliveryStatus}
            className={
              deliveryStatus === "read"
                ? "text-primary-foreground"
                : "text-primary-foreground/70"
            }
          >
            <DeliveryStatusIcon status={deliveryStatus} />
          </span>
        ) : null}
      </span>
    </time>
  );
}
