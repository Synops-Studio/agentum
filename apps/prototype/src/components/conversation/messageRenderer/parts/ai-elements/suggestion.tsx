import { Button } from "@/components/ui/button";
import { readStrings, type DataRecord } from "./utils";

export type SuggestionElementProps = {
  data: DataRecord;
  onSelect?: (suggestion: string) => void;
};

export function SuggestionElement({ data, onSelect }: SuggestionElementProps) {
  const suggestions = readStrings(data.items);
  if (suggestions.length === 0) return null;

  return (
    <div className="scrollbar-none flex scroll-fade-x gap-2 overflow-x-auto overscroll-x-contain">
      {suggestions.map((suggestion) => (
        <Button
          key={suggestion}
          variant="outline"
          size="sm"
          className="shrink-0"
          onClick={() => onSelect?.(suggestion)}
        >
          {suggestion}
        </Button>
      ))}
    </div>
  );
}
