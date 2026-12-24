import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";
import type { ConversationMessage } from "../types";
import {
  MessageTimestamp,
  useMessageTimestamp,
} from "./parts/message-timestamp";
import type { MessageDeliveryStatus } from "./types";
import { getMessageText } from "./types";

export function UserMessage({
  message,
  deliveryStatus = "sent",
}: {
  message: ConversationMessage;
  deliveryStatus?: MessageDeliveryStatus;
}) {
  const text = getMessageText(message);
  const sentAt = useMessageTimestamp(message);

  return (
    <Message align="end">
      <MessageContent>
        <Bubble align="end" className="max-w-[66.6667%]">
          <BubbleContent>
            <div className="flex flex-col gap-1">
              <div>{text}</div>
              <MessageTimestamp
                value={sentAt}
                className="text-primary-foreground/75"
                deliveryStatus={deliveryStatus}
              />
            </div>
          </BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  );
}
