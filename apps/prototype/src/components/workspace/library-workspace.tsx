"use client";

import { useWorkspaceRouter } from "@/lib/workspace-router";

import { assetPath } from "@/lib/asset-path";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronRight, Ellipsis, FileText, Search } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { LibraryControls, LibraryItemCount, type FileFilter, type LibraryView } from "@/components/workspace/library-controls";
import { SocialServiceIcon } from "@/components/workspace/social-service-icon";
import { ProjectsNavIcon } from "@/components/workspace/workspace-icons";
import { cn } from "@/lib/utils";

type Folder = { kind: "folder"; id: string; name: string; parent: string | null; type: string };
type File = { kind: "file"; id: string; name: string; parent: string; modified: string; content: string };
export type LibraryItem = Folder | File;

const googleDriveId = "google-drive";
const serviceIds = new Set(["google-drive", "telegram", "instagram", "bale", "eitaa", "rubika"]);
const folders: Folder[] = [
  { kind: "folder", id: "agentum-drive", name: "Agentum Drive", parent: null, type: "Folder" },
  { kind: "folder", id: googleDriveId, name: "Google Drive", parent: null, type: "External drive" },
  { kind: "folder", id: "telegram", name: "Telegram", parent: null, type: "Messaging service" },
  { kind: "folder", id: "instagram", name: "Instagram", parent: null, type: "Social network" },
  { kind: "folder", id: "bale", name: "Bale", parent: null, type: "Messaging service" },
  { kind: "folder", id: "eitaa", name: "Eitaa", parent: null, type: "Messaging service" },
  { kind: "folder", id: "rubika", name: "Rubika", parent: null, type: "Social network" },
  { kind: "folder", id: "personal", name: "My files", parent: "agentum-drive", type: "Private folder" },
  { kind: "folder", id: "agentum", name: "Agentum", parent: "agentum-drive", type: "Folder" },
  { kind: "folder", id: "synops", name: "SynOps", parent: "agentum-drive", type: "Folder" },
  { kind: "folder", id: "shared", name: "Shared with me", parent: googleDriveId, type: "Folder" },
  { kind: "folder", id: "google-projects", name: "Project files", parent: googleDriveId, type: "Folder" },
];

const files: File[] = [
  { kind: "file", id: "weekly-plan", parent: "personal", name: "Weekly plan.md", modified: "Dec 18", content: "Review project priorities, confirm owners, and draft the weekly update." },
  { kind: "file", id: "meeting-notes", parent: "personal", name: "Meeting notes.md", modified: "Dec 16", content: "Confirm the navigation layout and collect feedback on the library preview." },
  { kind: "file", id: "product-direction", parent: "agentum", name: "Product direction.md", modified: "Dec 17", content: "Keep the workspace easy to browse. Make the current location and available actions visible." },
  { kind: "file", id: "ops-overview", parent: "synops", name: "Operations overview.md", modified: "Dec 16", content: "A reference for the team’s recurring operations and project handoffs." },
  { kind: "file", id: "shared-roadmap", parent: "shared", name: "Shared roadmap.md", modified: "Dec 19", content: "Review active milestones and collect feedback for the next release." },
  { kind: "file", id: "project-brief", parent: "google-projects", name: "Project brief.md", modified: "Dec 18", content: "Describe the project goals, deliverables, and review dates." },
];

const libraryItems: LibraryItem[] = [...folders, ...files];
const folderColumns = "grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_7.5rem_5.25rem]";
const fileColumns = "grid-cols-[minmax(0,1fr)_4.5rem] sm:grid-cols-[minmax(0,1fr)_7.5rem_5.25rem]";

function GoogleDriveLogo() {
  return <img src={assetPath("/catalog-assets/service-logos/google-drive.svg")} alt="" className="size-full object-contain" />;
}

function GoogleDriveConnect({ name, onConnect }: { name: string; onConnect: () => void }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button size="sm" variant="outline" aria-label={`Connect ${name}`} className="h-9 rounded-full px-3 sm:h-8" />}>
        Connect
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Connect {name}</DialogTitle>
          <DialogDescription>Open a sample Google Drive in this preview.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" className="rounded-full" />}>Cancel</DialogClose>
          <DialogClose render={<Button className="rounded-full" onClick={onConnect} />}>Connect</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function LibraryItemRow({ item, view, fileFolder, googleDriveConnected, onOpen, onConnect }: {
  item: LibraryItem;
  view: LibraryView;
  fileFolder: boolean;
  googleDriveConnected: boolean;
  onOpen: () => void;
  onConnect: () => void;
}) {
  const googleDrive = item.id === googleDriveId;
  const service = item.kind === "folder" && serviceIds.has(item.id);
  const needsConnection = service && !googleDriveConnected;
  const itemType = item.kind === "file" ? item.modified : googleDriveConnected && googleDrive ? "Connected" : item.type;
  const grid = view === "grid";
  const nameClass = "flex min-w-0 items-center gap-3 text-start";
  const name = (
    <>
      <span aria-hidden="true" className={cn("grid size-9 shrink-0 place-items-center overflow-hidden rounded-md text-muted-foreground", !service && "bg-surface-muted")}>
        {googleDrive ? <GoogleDriveLogo /> : item.id === "telegram" || item.id === "instagram" || item.id === "eitaa" || item.id === "bale" || item.id === "rubika" ? <SocialServiceIcon service={item.id} /> : item.kind === "folder" ? <ProjectsNavIcon className="size-5" /> : <FileText className="size-4.5" />}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium" title={item.name}>{item.name}</span>
        {grid || item.kind === "folder" ? <span className={cn("block truncate text-xs text-muted-foreground", !grid && "sm:hidden")}>{itemType}</span> : null}
      </span>
    </>
  );

  return (
    <li className={cn(
      "relative min-w-0 items-center gap-x-3 px-3 sm:px-4",
      grid ? "flex min-h-20 justify-between rounded-lg border bg-card py-3" : cn("grid min-h-14 border-b border-border/70 py-2", fileFolder ? fileColumns : folderColumns),
      !needsConnection && "hover:bg-muted",
    )}>
      {needsConnection ? <div className={nameClass}>{name}</div> : (
        <button type="button" className={cn(nameClass, "rounded-sm after:absolute after:inset-0 after:rounded-lg focus-visible:outline-2 focus-visible:outline-ring")} onClick={onOpen}>
          {name}
        </button>
      )}
      {!grid ? <span className={cn("truncate text-xs text-muted-foreground", !fileFolder && "hidden sm:block")}>{itemType}</span> : null}
      {needsConnection ? (
        <span className="justify-self-end"><GoogleDriveConnect name={item.name} onConnect={onConnect} /></span>
      ) : !grid && item.kind === "file" ? (
        <span className="hidden justify-self-end text-xs text-muted-foreground sm:block">{new TextEncoder().encode(item.content).length} B</span>
      ) : !grid ? <ChevronRight aria-hidden="true" className="size-4 shrink-0 justify-self-end text-muted-foreground" /> : null}
    </li>
  );
}

export function LibraryWorkspace({ googleDriveConnected, onConnectGoogleDrive }: { googleDriveConnected: boolean; onConnectGoogleDrive: () => void }) {
  const pathname = usePathname();
  const router = useWorkspaceRouter();
  const folderId = pathname.split("/").filter(Boolean).at(-1);
  const folder = folders.find((item) => item.id === folderId) ?? null;
  const [view, setView] = useState<LibraryView>("list");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FileFilter>("All");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const parent = folders.find((item) => item.id === folder?.parent);
  const ancestors: Folder[] = [];
  for (let ancestor = parent; ancestor; ancestor = folders.find((item) => item.id === ancestor?.parent)) {
    ancestors.push(ancestor);
  }
  const fileFolder = Boolean(folder?.parent);
  const searchLabel = fileFolder ? "Search files" : "Search folders";
  const search = query.trim().toLowerCase();
  const entries = libraryItems.filter((item) => (
    item.parent === (folder?.id ?? null) && item.name.toLowerCase().includes(search) && (item.kind === "folder" || filter !== "Images")
  ));

  function openFolder(nextFolder: Folder | null) {
    const path: string[] = [];
    let item: Folder | undefined = nextFolder ?? undefined;
    while (item) { path.unshift(item.id); item = folders.find((candidate) => candidate.id === item?.parent); }
    router.push(`/library${path.length ? `/${path.map(encodeURIComponent).join("/")}` : ""}`);
    setQuery("");
  }

  return (
    <main className="mx-auto w-full max-w-[800px] px-3 pb-12 pt-5 md:px-8 md:pt-24 md:[@media(max-height:499px)]:pt-6">
      <PageHeader
        title={<h1 className="flex h-9 items-center text-base font-semibold md:text-2xl md:tracking-tight">Library</h1>}
        search={
          <InputGroup className="h-9 rounded-full border-border bg-popover/70">
            <InputGroupAddon className="ps-3"><Search aria-hidden="true" /></InputGroupAddon>
            <InputGroupInput type="search" aria-label={searchLabel} placeholder={searchLabel} value={query} onChange={(event) => setQuery(event.target.value)} />
          </InputGroup>
        }
        actions={
          <LibraryControls filter={filter} onFilterChange={setFilter} view={view} onViewChange={setView} />
        }
      />

      <section className="mt-4 md:mt-5" aria-label="Library items">
        <div className="mb-2 flex h-9 min-w-0 items-center justify-between gap-2 px-3 sm:px-4">
          {folder ? (
            <nav aria-label="Folders" className="flex h-8 min-w-0 items-center gap-1 text-sm sm:gap-2">
              <button type="button" className="shrink-0 rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring" onClick={() => openFolder(null)}>Library</button>
              {ancestors.length > 1 ? (
                <>
                  <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
                  <DropdownMenu>
                    <DropdownMenuTrigger aria-label="Show other parent folders" className="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">
                      <Ellipsis aria-hidden="true" className="size-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56">
                      {ancestors.slice(1).reverse().map((ancestor) => (
                        <DropdownMenuItem key={ancestor.id} onClick={() => openFolder(ancestor)}>
                          <span className="truncate" title={ancestor.name}>{ancestor.name}</span>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : null}
              {parent ? (
                <>
                  <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
                  <button type="button" className="min-w-0 truncate rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring" title={parent.name} onClick={() => openFolder(parent)}>{parent.name}</button>
                </>
              ) : null}
              <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
              <span className="min-w-0 shrink-[0.5] truncate font-medium" title={folder.name} aria-current="location">{folder.name}</span>
            </nav>
          ) : <h2 className="text-sm font-medium text-muted-foreground">Drives</h2>}
          <LibraryItemCount count={entries.length} />
        </div>
        {view === "list" && entries.length ? (
          <div className={cn("grid gap-x-3 border-b border-border px-3 py-3 text-xs font-medium text-muted-foreground sm:px-4", fileFolder ? fileColumns : folderColumns)}>
            <span>Name</span>
            {fileFolder ? <><span>Modified</span><span className="hidden text-end sm:block">Size</span></> : <span className="hidden sm:block">Type</span>}
          </div>
        ) : null}
        {entries.length ? (
          <ul className={view === "grid" ? "grid gap-3 sm:grid-cols-2" : undefined}>
            {entries.map((item) => (
              <LibraryItemRow
                key={item.id}
                item={item}
                view={view}
                fileFolder={fileFolder}
                googleDriveConnected={googleDriveConnected}
                onConnect={onConnectGoogleDrive}
                onOpen={() => item.kind === "folder" ? openFolder(item) : setSelectedFile(item)}
              />
            ))}
          </ul>
        ) : <p role="status" className="py-16 text-center text-sm text-muted-foreground">{search || filter !== "All" ? fileFolder ? "No files found" : "No folders found" : "This folder is empty"}</p>}
      </section>

      <Dialog open={selectedFile !== null} onOpenChange={(open) => { if (!open) setSelectedFile(null); }}>
        {selectedFile ? (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selectedFile.name}</DialogTitle>
              <DialogDescription>{selectedFile.modified}</DialogDescription>
            </DialogHeader>
            <p className="leading-relaxed">{selectedFile.content}</p>
          </DialogContent>
        ) : null}
      </Dialog>
    </main>
  );
}
