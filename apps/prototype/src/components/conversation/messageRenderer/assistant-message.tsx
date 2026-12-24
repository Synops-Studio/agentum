import { Message, MessageContent } from "@/components/ui/message";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Trace } from "@/components/ui/trace";
import type { ConversationMessage } from "../types";
import { isToolMessagePart, readMessageParts } from "./types";
import type {
  MessagePartRenderers,
  MessageRendererHandlers,
} from "./types";
import { renderMessagePart } from "./part-renderer";
import {
  MessageTimestamp,
  useMessageTimestamp,
} from "./parts/message-timestamp";

export function AssistantMessage({
  message,
  streaming,
  inBubble = false,
  partRenderers,
  handlers,
}: {
  message: ConversationMessage;
  streaming: boolean;
  inBubble?: boolean;
  partRenderers?: MessagePartRenderers;
  handlers?: MessageRendererHandlers;
}) {
  const sentAt = useMessageTimestamp(message);
  const parts = readMessageParts(message);
  const traceParts = parts.filter(
    (part) => part.type === "reasoning" || isToolMessagePart(part),
  );
  const responseParts = parts.filter(
    (part) => part.type !== "reasoning" && !isToolMessagePart(part),
  ).filter((part) =>
    part.type === "text"
      ? typeof part.text === "string" && part.text.trim().length > 0
      : part.type.startsWith("data-") ||
        part.type === "source-url" ||
        Boolean(partRenderers?.[part.type]),
  );
  const response = responseParts.map((part, index) => (
    <div key={typeof part.id === "string" ? part.id : index}>
      {renderMessagePart({ message, part, streaming, handlers }, partRenderers)}
    </div>
  ));

  return (
    <Message>
      <MessageContent className="gap-3">
        {traceParts.length > 0 ? (
          <Trace>
            {traceParts.map((part, index) => (
              <div key={typeof part.id === "string" ? part.id : index}>
                {renderMessagePart({ message, part, streaming, handlers }, partRenderers)}
              </div>
            ))}
          </Trace>
        ) : null}
        {inBubble && response.length > 0 ? (
          <Bubble align="start" variant="secondary">
            <BubbleContent>
              <div className="flex flex-col gap-1">
                {response}
                <MessageTimestamp value={streaming ? null : sentAt} />
              </div>
            </BubbleContent>
          </Bubble>
        ) : (
          response.length > 0 ? (
            <div className="flex flex-col gap-1">
              {response}
              <MessageTimestamp
                value={streaming ? null : sentAt}
                align="start"
              />
            </div>
          ) : null
        )}
      </MessageContent>
    </Message>
  );
}
