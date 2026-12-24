"use client";

import { useWorkspaceRouter } from "@/lib/workspace-router";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronRight, Search } from "lucide-react";
import { LibraryControls, LibraryItemCount, type FileFilter, type LibraryView } from "@/components/workspace/library-controls";
import { LibraryItemRow, type LibraryItem } from "@/components/workspace/library-workspace";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function ProjectDrive({ projectName, files }: { projectName: string; files: string[] }) {
  const pathname = usePathname();
  const router = useWorkspaceRouter();
  const [view, setView] = useState<LibraryView>("list");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FileFilter>("All");
  const [selected, setSelected] = useState<Extract<LibraryItem, { kind: "file" }> | null>(null);
  const items: LibraryItem[] = [
    { kind: "folder", id: "documents", name: "Documents", parent: null, type: "Folder" },
    { kind: "folder", id: "planning", name: "Planning", parent: null, type: "Folder" },
    { kind: "folder", id: "archive", name: "Archive", parent: "documents", type: "Folder" },
    ...files.map((name, index) => ({ kind: "file" as const, id: `file-${index}`, name, parent: index === 0 ? "" : index === 1 ? "documents" : "planning", modified: ["Dec 22", "Dec 20", "Dec 18"][index % 3], content: `Project document for ${projectName}.` })),
    { kind: "file", id: "brief", name: "Project brief.md", parent: "documents", modified: "Dec 19", content: `Goals and background for ${projectName}.` },
    { kind: "file", id: "notes", name: "Meeting notes.md", parent: "planning", modified: "Dec 18", content: `Planning notes for ${projectName}.` },
    { kind: "file", id: "archive-file", name: "Previous notes.md", parent: "archive", modified: "Dec 12", content: `Earlier notes for ${projectName}.` },
  ];
  const parts = pathname.split("/").filter(Boolean);
  const path = parts.slice(3).map((id) => items.find((item) => item.kind === "folder" && item.id === id)).filter((item): item is Extract<LibraryItem, { kind: "folder" }> => Boolean(item));
  function setPath(next: { id: string }[]) {
    router.push(`/projects/${encodeURIComponent(parts[1])}/drive${next.length ? `/${next.map((folder) => encodeURIComponent(folder.id)).join("/")}` : ""}`);
  }
  const parent = path.at(-1)?.id ?? "";
  const visible = items.filter((item) => (item.parent ?? "") === parent && item.name.toLowerCase().includes(query.trim().toLowerCase()) && (item.kind === "folder" || filter !== "Images"));

  return (
    <div>
      <div className="flex items-center gap-2 md:justify-end">
        <InputGroup className="h-9 min-w-0 flex-1 rounded-full border-border bg-popover/70 md:max-w-72"><InputGroupAddon className="ps-3"><Search aria-hidden="true" /></InputGroupAddon><InputGroupInput type="search" aria-label="Search project drive" placeholder="Search files and folders" value={query} onChange={(event) => setQuery(event.target.value)} /></InputGroup>
        <LibraryControls filter={filter} onFilterChange={setFilter} view={view} onViewChange={setView} />
      </div>
      <div className="mb-2 mt-4 flex h-9 min-w-0 items-center justify-between gap-2 px-3 sm:px-4">
        <nav aria-label="Project drive path" className="flex min-w-0 items-center gap-1 text-sm">
          <button type="button" onClick={() => { setPath([]); setQuery(""); }} className="min-w-0 truncate text-muted-foreground hover:text-foreground" title={projectName}>{projectName}</button>
          {path.map((folder, index) => <span key={folder.id} className="flex min-w-0 items-center gap-1"><ChevronRight className="size-3.5 shrink-0 text-muted-foreground" /><button type="button" title={folder.name} aria-current={index === path.length - 1 ? "location" : undefined} onClick={() => { setPath(path.slice(0, index + 1)); setQuery(""); }} className="truncate text-muted-foreground hover:text-foreground aria-[current=location]:font-medium aria-[current=location]:text-foreground">{folder.name}</button></span>)}
        </nav>
        <LibraryItemCount count={visible.length} />
      </div>
      {view === "list" && visible.length > 0 && <div className="grid grid-cols-[minmax(0,1fr)_4.5rem] gap-x-3 border-b border-border px-3 py-3 text-xs font-medium text-muted-foreground sm:grid-cols-[minmax(0,1fr)_7.5rem_5.25rem] sm:px-4"><span>Name</span><span>Modified</span><span className="hidden text-end sm:block">Size</span></div>}
      {visible.length ? <ul className={view === "grid" ? "grid gap-3 sm:grid-cols-2" : undefined}>{visible.map((item) => <LibraryItemRow key={item.id} item={item} view={view} fileFolder googleDriveConnected onConnect={() => {}} onOpen={() => { if (item.kind === "folder") { setPath([...path, { id: item.id }]); setQuery(""); } else setSelected(item); }} />)}</ul> : <p role="status" className="py-12 text-center text-sm text-muted-foreground">No files or folders found.</p>}
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>{selected && <DialogContent><DialogHeader><DialogTitle>{selected.name}</DialogTitle><DialogDescription>{selected.modified}</DialogDescription></DialogHeader><p className="text-sm text-muted-foreground">{selected.content}</p></DialogContent>}</Dialog>
    </div>
  );
}
