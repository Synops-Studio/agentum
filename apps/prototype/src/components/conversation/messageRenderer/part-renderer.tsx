import { MarkdownMessage } from "./parts/markdown-message";
import { ReasoningPart } from "./parts/reasoning-part";
import { ToolPart } from "./parts/tool-part";
import { AiElementRenderer } from "./parts/ai-elements/ai-element-renderer";
import { InlineCitation } from "./parts/ai-elements/inline-citation";
import type {
  MessagePartRendererProps,
  MessagePartRenderers,
} from "./types";
import { isToolMessagePart, readMessageParts } from "./types";

export function renderMessagePart(
  props: MessagePartRendererProps,
  customRenderers?: MessagePartRenderers,
) {
  const { part, message, handlers } = props;
  const CustomRenderer =
    customRenderers?.[part.type] ??
    (isToolMessagePart(part) ? customRenderers?.["tool-*"] : undefined);

  if (CustomRenderer) {
    return <CustomRenderer {...props} />;
  }

  if (part.type === "text") {
    return (
      <MarkdownMessage
        content={typeof part.text === "string" ? part.text : ""}
        citations={readMessageParts(message)
          .filter((source) => source.type === "source-url")
          .map((source) => ({
            sourceId: typeof source.sourceId === "string" ? source.sourceId : "",
            url: typeof source.url === "string" ? source.url : "",
            title: typeof source.title === "string" ? source.title : undefined,
          }))
          .filter((source) => source.url.length > 0)}
      />
    );
  }
  if (part.type === "source-url") {
    const sourceId = typeof part.sourceId === "string" ? part.sourceId : "";
    const url = typeof part.url === "string" ? part.url : "";
    const title = typeof part.title === "string" ? part.title : undefined;
    const messageText = readMessageParts(message)
      .filter((messagePart) => messagePart.type === "text")
      .map((messagePart) =>
        typeof messagePart.text === "string" ? messagePart.text : "",
      )
      .join("\n");
    const isReferencedInline =
      (title && messageText.includes(`[${title}]`)) ||
      (sourceId && messageText.includes(`[${sourceId}]`));

    return url && !isReferencedInline ? (
      <InlineCitation source={{ sourceId, url, title }} />
    ) : null;
  }
  if (part.type.startsWith("data-")) {
    return (
      <AiElementRenderer
        part={part}
        messageId={message.id}
        handlers={handlers}
      />
    );
  }
  if (part.type === "reasoning") {
    return <ReasoningPart part={part} streaming={props.streaming} />;
  }
  if (isToolMessagePart(part)) {
    return (
      <ToolPart
        part={part}
        streaming={props.streaming}
        onApprovalResponse={handlers?.onToolApproval}
      />
    );
  }

  return null;
}
