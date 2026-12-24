"use client";

import type { ReactNode } from "react";
import { cn } from "cn";

import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import type {
  ConversationMessage,
  ConversationMessageRenderer,
} from "./types";

export type MessagesProps<TMessage extends ConversationMessage> = {
  messages: readonly TMessage[];
  busy?: boolean;
  emptyState?: ReactNode;
  renderMessage: ConversationMessageRenderer<TMessage>;
  contentClassName?: string;
  className?: string;
};

export function Messages<TMessage extends ConversationMessage>({
  messages,
  busy = false,
  emptyState,
  renderMessage,
  contentClassName,
  className,
}: MessagesProps<TMessage>) {
  if (messages.length === 0) {
    return (
      <div className={cn("h-full", className)}>
        <div className={cn("mx-auto h-full w-full", contentClassName)}>
          {emptyState}
        </div>
      </div>
    );
  }

  const lastMessageId = messages.at(-1)?.id;

  return (
    <MessageScrollerProvider autoScroll>
      <MessageScroller className={className} data-glisse-backdrop="">
        <MessageScrollerViewport>
          <MessageScrollerContent
            aria-busy={busy}
            className={cn(
              "mx-auto w-full gap-6 pt-16 pb-[10.75rem]",
              contentClassName,
            )}
          >
            {messages.map((message) => (
              <MessageScrollerItem
                key={message.id}
                messageId={message.id}
                scrollAnchor={message.role === "user"}
                className="animate-in fade-in blur-in-4 duration-500 ease-out motion-reduce:animate-none"
              >
                <div className="w-full">
                  {renderMessage(message, busy && message.id === lastMessageId)}
                </div>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton style={{ bottom: "8.25rem" }} />
      </MessageScroller>
    </MessageScrollerProvider>
  );
}
