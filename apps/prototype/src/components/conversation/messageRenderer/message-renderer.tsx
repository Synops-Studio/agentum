import { Message, MessageContent } from "@/components/ui/message";
import type { ConversationMessage } from "../types";
import { AssistantMessage } from "./assistant-message";
import { UserMessage } from "./user-message";
import { renderMessagePart } from "./part-renderer";
import type {
  MessagePartRenderers,
  MessageRendererHandlers,
  MessageDeliveryStatus,
} from "./types";
import { readMessageParts } from "./types";
import { useAssistantMessagesInBubbles } from "../conversation-render-context";

export function MessageRenderer({
  message,
  streaming = false,
  partRenderers,
  handlers,
  deliveryStatus,
}: {
  message: ConversationMessage;
  streaming?: boolean;
  partRenderers?: MessagePartRenderers;
  handlers?: MessageRendererHandlers;
  deliveryStatus?: MessageDeliveryStatus;
}) {
  const assistantMessagesInBubbles = useAssistantMessagesInBubbles();

  if (message.role === "user") {
    return <UserMessage message={message} deliveryStatus={deliveryStatus} />;
  }

  if (message.role === "assistant") {
    return (
      <AssistantMessage
        message={message}
        streaming={streaming}
        inBubble={assistantMessagesInBubbles}
        partRenderers={partRenderers}
        handlers={handlers}
      />
    );
  }

  return (
    <Message>
      <MessageContent>
        {readMessageParts(message).map((part, index) => (
          <div key={typeof part.id === "string" ? part.id : index}>
            {renderMessagePart(
              { message, part, streaming, handlers },
              partRenderers,
            )}
          </div>
        ))}
      </MessageContent>
    </Message>
  );
}
