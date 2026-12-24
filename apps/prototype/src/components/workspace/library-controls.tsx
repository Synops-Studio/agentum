"use client";

import { Grid2X2, List } from "lucide-react";

export const fileFilters = ["All", "Images", "Documents"] as const;
export type FileFilter = (typeof fileFilters)[number];
export type LibraryView = "list" | "grid";

export function LibraryControls({ filter, onFilterChange, view, onViewChange }: {
  filter: FileFilter;
  onFilterChange: (value: FileFilter) => void;
  view: LibraryView;
  onViewChange: (value: LibraryView) => void;
}) {
  return (
    <div className="flex shrink-0 items-center gap-1 text-muted-foreground">
      <select aria-label="File type" value={filter} onChange={(event) => {
        const value = fileFilters.find((item) => item === event.target.value);
        if (value) onFilterChange(value);
      }} className="h-8 shrink-0 rounded-full border border-border bg-popover px-2.5 text-xs leading-none text-foreground focus-visible:outline-2 focus-visible:outline-ring">
        {fileFilters.map((value) => <option key={value}>{value}</option>)}
      </select>
      {([{ value: "grid", label: "Grid view", Icon: Grid2X2 }, { value: "list", label: "List view", Icon: List }] as const).map(({ value, label, Icon }) => (
        <button key={value} type="button" aria-label={label} aria-pressed={view === value} onClick={() => onViewChange(value)} className="grid size-9 place-items-center rounded-full hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-surface-muted aria-pressed:text-foreground"><Icon aria-hidden="true" className="size-4" /></button>
      ))}
    </div>
  );
}

export function LibraryItemCount({ count }: { count: number }) {
  return <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{count} {count === 1 ? "item" : "items"}</span>;
}
