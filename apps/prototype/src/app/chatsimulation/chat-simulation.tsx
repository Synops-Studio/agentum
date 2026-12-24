"use client";

import * as React from "react";
import { useChat } from "@ai-sdk/react";
import { lastAssistantMessageIsCompleteWithApprovalResponses } from "ai";
import { useTheme } from "next-themes";
import {
  MoonIcon,
  MessageSquareTextIcon,
  PhoneCallIcon,
  RotateCwIcon,
  SearchIcon,
  SunIcon,
  UserRoundIcon,
} from "lucide-react";

import {
  Composer,
  Conversation,
  ConversationEmptyState,
  ConversationHeader,
  Messages,
} from "@/components/conversation";
import { MessageRenderer } from "@/components/conversation/messageRenderer";
import {
  isToolMessagePart,
  readMessageParts,
} from "@/components/conversation/messageRenderer/types";
import { ContextActions } from "./context-actions";
import { ComposerTools } from "./composer-tools";
import type { MessageDeliveryStatus } from "@/components/conversation/messageRenderer/types";
import {
  chat,
  getMessageText,
  initialMessages,
  transport,
  type ChatMessage,
} from "./scenario";

function getAgentStatus(messages: readonly ChatMessage[], status: string) {
  if (status === "error") return "Something went wrong";
  if (status === "ready") return "Ready";

  const assistantMessage = [...messages]
    .reverse()
    .find((message) => message.role === "assistant");

  if (!assistantMessage) return "Thinking...";

  const parts = readMessageParts(assistantMessage);
  const activeTool = [...parts].reverse().find((part) => {
    if (!isToolMessagePart(part)) return false;

    return ![
      "output-available",
      "output-error",
      "output-denied",
    ].includes(String(part.state));
  });

  if (activeTool) {
    if (activeTool.state === "approval-requested") {
      return "Waiting for approval...";
    }

    if (activeTool.state === "input-streaming") {
      return "Preparing command...";
    }

    const toolName =
      activeTool.type === "dynamic-tool"
        ? typeof activeTool.toolName === "string"
          ? activeTool.toolName
          : "tool"
        : activeTool.type.slice("tool-".length);
    const input = activeTool.input;

    return typeof input === "object" && input !== null && "command" in input
      ? "Running command..."
      : `Running ${toolName.replace(/([a-z])([A-Z])/g, "$1 $2")}...`;
  }

  const isThinking = parts.some(
    (part) => part.type === "reasoning" && part.state === "streaming",
  );
  if (isThinking) return "Thinking...";

  const isWriting = parts.some(
    (part) =>
      part.type === "text" &&
      typeof part.text === "string" &&
      part.text.trim().length > 0,
  );
  if (status === "streaming" && isWriting) return "Typing...";

  return "Thinking...";
}

function getUserDeliveryStatus(
  messages: readonly ChatMessage[],
  message: ChatMessage,
  status: string,
): MessageDeliveryStatus {
  const messageIndex = messages.findIndex((item) => item.id === message.id);
  const hasAssistantReply = messages
    .slice(messageIndex + 1)
    .some((item) => item.role === "assistant");

  const latestUserMessage = [...messages]
    .reverse()
    .find((item) => item.role === "user");

  if (hasAssistantReply) return "read";

  if (latestUserMessage?.id === message.id && status === "submitted") {
    return "sending";
  }

  return "sent";
}

export function ChatSimulation({ agentName = "Agentum", embedded = false, onBack }: { agentName?: string; embedded?: boolean; onBack?: () => void } = {}) {
  const { resolvedTheme, setTheme } = useTheme();
  const [themeMounted, setThemeMounted] = React.useState(false);
  const {
    messages,
    sendMessage,
    setMessages,
    addToolApprovalResponse,
    status,
  } = useChat({
    messages: initialMessages,
    transport,
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithApprovalResponses,
  });
  const [draft, setDraft] = React.useState<string | null>(null);
  const [assistantMessagesInBubbles, setAssistantMessagesInBubbles] =
    React.useState(false);
  const nextMessage = chat.next(messages);
  const busy = status === "submitted" || status === "streaming";
  const agentStatus = getAgentStatus(messages, status);
  const isDark = themeMounted && resolvedTheme === "dark";
  const text = draft ?? getMessageText(nextMessage);
  const canSend = text.trim().length > 0 && !busy;

  React.useEffect(() => setThemeMounted(true), []);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSend) return;

    const sentAt = new Date().toISOString();

    if (draft === null && nextMessage) {
      const metadata =
        typeof nextMessage.metadata === "object" &&
        nextMessage.metadata !== null
          ? (nextMessage.metadata as Record<string, unknown>)
          : {};

      void sendMessage({
        ...nextMessage,
        metadata: { ...metadata, sentAt },
      });
    } else {
      void sendMessage({ text: text.trim(), metadata: { sentAt } });
    }
    setDraft(null);
  }

  function resetConversation() {
    if (busy) return;
    setMessages(initialMessages);
    setDraft(null);
  }

  function restoreCheckpoint(messageId: string) {
    const checkpointIndex = messages.findIndex(
      (message) => message.id === messageId,
    );
    if (checkpointIndex >= 0) {
      setMessages(messages.slice(0, checkpointIndex + 1));
      setDraft(null);
    }
  }

  return (
    <main
      lang="en"
      dir="ltr"
      className={embedded ? "h-[calc(100dvh-5rem)] w-full bg-background text-foreground md:h-dvh" : "h-dvh min-h-dvh w-full bg-background text-foreground"}
    >
      <Conversation
        assistantMessagesInBubbles={assistantMessagesInBubbles}
        header={
          <ConversationHeader
            title={agentName}
            description={agentStatus}
            descriptionClassName={status === "ready" ? undefined : "text-primary"}
            onBack={onBack ?? (() => window.history.back())}
            profileMenu={[
              { label: "Profile", icon: <UserRoundIcon /> },
              { label: "Call", icon: <PhoneCallIcon /> },
              { label: "Search", icon: <SearchIcon /> },
              "separator",
              {
                label: isDark ? "Switch to light mode" : "Switch to dark mode",
                icon: isDark ? <SunIcon /> : <MoonIcon />,
                onSelect: () => setTheme(isDark ? "light" : "dark"),
                disabled: !themeMounted,
              },
              "separator",
              {
                label: `Agent messages in bubbles: ${assistantMessagesInBubbles ? "On" : "Off"}`,
                icon: <MessageSquareTextIcon />,
                onSelect: () =>
                  setAssistantMessagesInBubbles((enabled) => !enabled),
              },
              "separator",
              {
                label: "Reset conversation",
                icon: <RotateCwIcon />,
                onSelect: resetConversation,
                disabled: busy,
              },
            ]}
          />
        }
        messages={
          <Messages
            className="overflow-hidden"
            contentClassName="max-w-[44rem] px-4"
            messages={messages}
            busy={busy}
            emptyState={
              <ConversationEmptyState
                title="What should we build?"
                description="The agent can read your code, run commands and make changes. Press send to start."
              />
            }
            renderMessage={(message, streaming) => (
              <MessageRenderer
                message={message}
                streaming={streaming}
                deliveryStatus={
                  message.role === "user"
                    ? getUserDeliveryStatus(messages, message, status)
                    : undefined
                }
                handlers={{
                  onRestoreCheckpoint: restoreCheckpoint,
                  onSuggestionSelect: setDraft,
                  onToolApproval: (id, approved) =>
                    void addToolApprovalResponse({ id, approved }),
                }}
              />
            )}
          />
        }
        composer={
          <Composer
            value={text}
            onChange={setDraft}
            onSubmit={onSubmit}
            busy={busy}
            toolbarStart={<ContextActions />}
            toolbarEnd={<ComposerTools />}
          />
        }
      />
    </main>
  );
}
