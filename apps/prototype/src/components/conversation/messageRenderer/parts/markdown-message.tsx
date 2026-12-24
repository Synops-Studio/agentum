import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block";
import { InlineCitation } from "./ai-elements/inline-citation";
import type { CitationSource } from "./ai-elements/utils";

const codeMark = String.fromCharCode(96);
const codeFence = codeMark.repeat(3);

export function MarkdownMessage({
  content,
  citations = [],
}: {
  content: string;
  citations?: CitationSource[];
}) {
  const blocks = content.trim().split(/\n{2,}/);

  return (
    <div className="flex max-w-full flex-col gap-3 text-sm leading-7">
      {blocks.map((block, index) => {
        if (block.startsWith(codeFence)) {
          const lines = block.split("\n");
          const code = lines
            .slice(1, lines.at(-1) === codeFence ? -1 : undefined)
            .join("\n");
          return (
            <CodeBlock key={index} size="sm">
              <CodeBlockContent wrap>{code}</CodeBlockContent>
            </CodeBlock>
          );
        }

        const lines = block.split("\n");
        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={index} className="list-disc space-y-1 ps-5">
              {lines.map((line, lineIndex) => (
                <li key={lineIndex}>
                  <InlineMarkdown citations={citations}>
                    {line.slice(2)}
                  </InlineMarkdown>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index}>
            <InlineMarkdown citations={citations}>{block}</InlineMarkdown>
          </p>
        );
      })}
    </div>
  );
}

function InlineMarkdown({
  children,
  citations,
}: {
  children: string;
  citations: CitationSource[];
}) {
  const tokenPattern = new RegExp(
    "(" +
      codeMark +
      "[^" +
      codeMark +
      "]+" +
      codeMark +
      "|\\*\\*[^*]+\\*\\*|\\[[^\\]]+\\])",
    "g",
  );

  return (
    <>
      {children.split(tokenPattern).map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith(codeMark) && part.endsWith(codeMark)) {
          return (
            <code
              key={index}
              className="rounded bg-muted px-1 py-0.5 font-mono text-[0.9em]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("[") && part.endsWith("]")) {
          const label = part.slice(1, -1);
          const source = citations.find(
            (citation) => citation.title === label || citation.sourceId === label,
          );
          if (source) {
            return <InlineCitation key={index} source={source} />;
          }
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}
