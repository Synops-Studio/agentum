import type { ReactNode } from "react";

export type ConversationMessage = {
  id: string;
  role: string;
  createdAt?: string | number | Date;
  metadata?: unknown;
  parts?: readonly unknown[];
};

export type ConversationMessageRenderer<TMessage extends ConversationMessage> = (
  message: TMessage,
  streaming: boolean,
) => ReactNode;
