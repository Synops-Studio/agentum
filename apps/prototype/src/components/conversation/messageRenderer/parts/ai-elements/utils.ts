import { createElement } from "react";
import {
  CircleCheckIcon,
  CircleDotIcon,
  CircleIcon,
  CircleXIcon,
  LoaderCircleIcon,
} from "lucide-react";
import type { MessagePart, MessageRendererHandlers } from "../../types";

export type DataRecord = Record<string, unknown>;

export type CitationSource = {
  sourceId: string;
  url: string;
  title?: string;
};

export type AgentElementHandlers = MessageRendererHandlers;

export function asRecord(value: unknown): DataRecord | null {
  return typeof value === "object" && value !== null
    ? (value as DataRecord)
    : null;
}

export function readData(part: MessagePart): DataRecord {
  return asRecord(part.data) ?? {};
}

export function readString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

export function readNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : fallback;
}

export function readRecords(value: unknown): DataRecord[] {
  return Array.isArray(value)
    ? value.map(asRecord).filter((record): record is DataRecord => record !== null)
    : [];
}

export function readStrings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

export function readStatus(value: unknown): string {
  return typeof value === "string" ? value : "done";
}

export function statusIcon(status: string) {
  if (status === "running" || status === "active") {
    return createElement(LoaderCircleIcon, { className: "animate-spin" });
  }
  if (status === "error" || status === "failed") {
    return createElement(CircleXIcon);
  }
  if (status === "pending" || status === "todo") {
    return createElement(CircleIcon);
  }
  if (
    status === "done" ||
    status === "complete" ||
    status === "completed" ||
    status === "passed" ||
    status === "success"
  ) {
    return createElement(CircleCheckIcon);
  }
  return createElement(CircleDotIcon);
}

export function traceStatus(
  status: string,
): "running" | "pending" | "error" | undefined {
  if (status === "running" || status === "active") return "running";
  if (status === "pending" || status === "todo") return "pending";
  if (status === "error" || status === "failed") return "error";
  return undefined;
}

export function hostname(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}
