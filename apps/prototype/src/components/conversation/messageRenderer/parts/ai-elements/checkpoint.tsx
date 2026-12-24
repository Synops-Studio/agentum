import { Button } from "@/components/ui/button";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { readString, type DataRecord } from "./utils";

export type CheckpointElementProps = {
  data: DataRecord;
  messageId: string;
  onRestore?: (messageId: string) => void;
};

export function CheckpointElement({
  data,
  messageId,
  onRestore,
}: CheckpointElementProps) {
  return (
    <Marker variant="separator">
      <MarkerContent>{readString(data.label, "Checkpoint")}</MarkerContent>
      <Button
        size="xs"
        variant="outline"
        disabled={!onRestore}
        onClick={() => onRestore?.(messageId)}
      >
        Restore
      </Button>
    </Marker>
  );
}
