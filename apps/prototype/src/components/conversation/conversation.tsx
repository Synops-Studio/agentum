"use client";

import type { ReactNode } from "react";
import { cn } from "cn";
import { AssistantMessagesInBubblesProvider } from "./conversation-render-context";

export type ConversationProps = {
  header?: ReactNode;
  messages: ReactNode;
  composer?: ReactNode;
  assistantMessagesInBubbles?: boolean;
  className?: string;
};

export function Conversation({
  header,
  messages,
  composer,
  assistantMessagesInBubbles = false,
  className,
}: ConversationProps) {
  return (
    <AssistantMessagesInBubblesProvider value={assistantMessagesInBubbles}>
      <div
        className={cn(
          "relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-surface-canvas",
          className
        )}
      >
        <section
          aria-label="Conversation"
          className="relative min-h-0 flex-1 overflow-hidden"
        >
          {header ? (
            <div className="absolute inset-x-0 top-0 z-30">{header}</div>
          ) : null}
          <div className="relative h-full w-full">
            {messages}
            {composer ? (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 [&>*]:pointer-events-auto">
                <div className="mx-auto w-full max-w-[44rem] px-4">
                  {composer}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </AssistantMessagesInBubblesProvider>
  );
}
