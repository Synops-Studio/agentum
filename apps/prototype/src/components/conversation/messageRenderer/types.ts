import type { ComponentType } from "react";

import type { ConversationMessage } from "../types";

export type MessageDeliveryStatus = "sending" | "sent" | "read";

export type MessagePart = Record<string, unknown> & {
  type: string;
};

export type MessagePartRendererProps = {
  message: ConversationMessage;
  part: MessagePart;
  streaming: boolean;
  handlers?: MessageRendererHandlers;
};

export type MessageRendererHandlers = {
  onRestoreCheckpoint?: (messageId: string) => void;
  onSuggestionSelect?: (suggestion: string) => void;
  onToolApproval?: (approvalId: string, approved: boolean) => void;
};

export type MessagePartRenderers = Partial<
  Record<string, ComponentType<MessagePartRendererProps>>
>;

export type MessageRendererProps = {
  message: ConversationMessage;
  streaming?: boolean;
  partRenderers?: MessagePartRenderers;
  handlers?: MessageRendererHandlers;
};

export function readMessageParts(
  message: ConversationMessage,
): MessagePart[] {
  if (!Array.isArray(message.parts)) {
    return [];
  }

  return message.parts.filter(isMessagePart);
}

export function isMessagePart(value: unknown): value is MessagePart {
  return (
    typeof value === "object" &&
    value !== null &&
    "type" in value &&
    typeof value.type === "string"
  );
}

export function isToolMessagePart(part: MessagePart) {
  return part.type === "dynamic-tool" || part.type.startsWith("tool-");
}

export function getMessageText(message: ConversationMessage) {
  return readMessageParts(message)
    .map((part) =>
      part.type === "text" && typeof part.text === "string" ? part.text : "",
    )
    .join("");
}
