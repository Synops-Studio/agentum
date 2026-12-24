import {
  ChevronRightIcon,
  FileIcon,
  FolderIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { asRecord, readRecords, readString, type DataRecord } from "./utils";

type FileTreeNode = {
  name: string;
  path: string;
  type: "file" | "folder";
  children: FileTreeNode[];
};

function readFileTreeNode(value: unknown): FileTreeNode | null {
  const record = asRecord(value);
  if (!record) return null;
  const type = record.type === "folder" ? "folder" : "file";
  const name = readString(record.name, readString(record.path, "Unnamed"));
  const path = readString(record.path, name);
  return {
    name,
    path,
    type,
    children: Array.isArray(record.children)
      ? record.children
          .map(readFileTreeNode)
          .filter((node): node is FileTreeNode => node !== null)
      : [],
  };
}

function FileTreeNodeView({ node }: { node: FileTreeNode }) {
  if (node.type === "folder") {
    return (
      <Collapsible defaultOpen>
        <CollapsibleTrigger
          render={
            <Button
              variant="ghost"
              size="sm"
              className="group w-full justify-start font-normal"
            />
          }
        >
          <ChevronRightIcon className="transition-transform group-data-panel-open/button:rotate-90" />
          <FolderIcon />
          {node.name}
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="ms-4 flex flex-col">
            {node.children.map((child) => (
              <FileTreeNodeView key={child.path} node={child} />
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  }

  return (
    <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
      <FileIcon />
      {node.name}
    </Button>
  );
}

export function FileTreeElement({ data }: { data: DataRecord }) {
  const nodes = readRecords(data.nodes)
    .map(readFileTreeNode)
    .filter((node): node is FileTreeNode => node !== null);

  return (
    <div className="flex min-w-0 flex-col">
      {nodes.map((node) => (
        <FileTreeNodeView key={node.path} node={node} />
      ))}
    </div>
  );
}
