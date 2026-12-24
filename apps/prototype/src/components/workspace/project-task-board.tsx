"use client";

import { assetPath } from "@/lib/asset-path";

import { useState } from "react";
import { ArrowLeft, ArrowRight, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { ProjectTask, TaskColumn } from "@/components/workspace/project-detail-workspace";

export const defaultTaskColumns: TaskColumn[] = [
  { id: "todo", label: "To do" },
  { id: "in_progress", label: "In progress" },
  { id: "done", label: "Done" },
];

export function ProjectTaskBoard({ tasks, onTasksChange, columns, onColumnsChange, onOpenTask }: {
  tasks: ProjectTask[];
  onTasksChange: (tasks: ProjectTask[]) => void;
  columns: TaskColumn[];
  onColumnsChange: (columns: TaskColumn[]) => void;
  onOpenTask: (index: number) => void;
}) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [columnName, setColumnName] = useState("");
  const [adding, setAdding] = useState(false);

  function moveTask(index: number, status: string) {
    onTasksChange(tasks.map((task, itemIndex) => itemIndex === index ? { ...task, status, done: status === "done" } : task));
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">Board</h2>
        <Button type="button" size="sm" variant="ghost" className="h-8 rounded-full text-muted-foreground" onClick={() => { setAdding(true); setColumnName(""); setEditing(null); }}><Plus className="size-4" />Add column</Button>
      </div>
      <Dialog open={adding || editing !== null} onOpenChange={(open) => { if (!open) { setAdding(false); setEditing(null); } }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{adding ? "Add column" : "Edit column"}</DialogTitle>
            <DialogDescription>Choose a name for this board column.</DialogDescription>
          </DialogHeader>
          <form className="space-y-5" onSubmit={(event) => {
            event.preventDefault();
            const label = columnName.trim();
            if (!label) return;
            onColumnsChange(adding ? [...columns, { id: crypto.randomUUID(), label }] : columns.map((column) => column.id === editing ? { ...column, label } : column));
            setAdding(false);
            setEditing(null);
          }}>
            <label className="block space-y-1.5 text-sm"><span>Column name</span><Input autoFocus maxLength={40} value={columnName} onChange={(event) => setColumnName(event.target.value)} /></label>
            <DialogFooter><Button type="button" variant="outline" onClick={() => { setAdding(false); setEditing(null); }}>Cancel</Button><Button type="submit" disabled={!columnName.trim()}>{adding ? "Add" : "Save"}</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <div className="flex items-start gap-2 overflow-x-auto pb-3" onDragOver={(event) => {
        if (draggedIndex === null) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX > bounds.right - 56) event.currentTarget.scrollLeft += 20;
        if (event.clientX < bounds.left + 56) event.currentTarget.scrollLeft -= 20;
      }}>
        {columns.map((column, columnIndex) => {
          const columnTasks = tasks.map((task, index) => ({ task, index })).filter(({ task }) => (task.status ?? (task.done ? "done" : "todo")) === column.id);
          return <section key={column.id} aria-label={column.label} onDragOver={(event) => { if (draggedIndex !== null) { event.preventDefault(); event.dataTransfer.dropEffect = "move"; setDragOver(column.id); } }} onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragOver(null); }} onDrop={(event) => { event.preventDefault(); if (draggedIndex !== null) moveTask(draggedIndex, column.id); setDraggedIndex(null); setDragOver(null); }} className={`min-h-32 w-[calc((100%-1rem)/3)] min-w-[160px] shrink-0 rounded-lg p-1 transition-colors ${dragOver === column.id ? "bg-selected/60" : ""}`}>
            <div className="mb-2 flex h-9 items-center gap-2 px-1">
              <h3 className="min-w-0 flex-1 truncate text-sm font-medium">{column.label} <span className="ml-1 text-xs tabular-nums text-muted-foreground">{columnTasks.length}</span></h3>
              <DropdownMenu>
                <DropdownMenuTrigger aria-label={`Options for ${column.label}`} className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"><MoreHorizontal className="size-4" /></DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuItem onClick={() => { setEditing(column.id); setColumnName(column.label); setAdding(false); }}><Pencil />Edit</DropdownMenuItem>
                  <DropdownMenuItem disabled={columnIndex === 0} onClick={() => { const next = [...columns]; [next[columnIndex - 1], next[columnIndex]] = [next[columnIndex], next[columnIndex - 1]]; onColumnsChange(next); }}><ArrowLeft />Move left</DropdownMenuItem>
                  <DropdownMenuItem disabled={columnIndex === columns.length - 1} onClick={() => { const next = [...columns]; [next[columnIndex], next[columnIndex + 1]] = [next[columnIndex + 1], next[columnIndex]]; onColumnsChange(next); }}><ArrowRight />Move right</DropdownMenuItem>
                  {column.id !== "todo" && column.id !== "done" && <DropdownMenuItem variant="destructive" onClick={() => { if (columnTasks.length && !window.confirm(`Move ${columnTasks.length} task(s) to ${columns.find((item) => item.id === "todo")?.label} and remove this column?`)) return; onTasksChange(tasks.map((task) => (task.status ?? (task.done ? "done" : "todo")) === column.id ? { ...task, status: "todo", done: false } : task)); onColumnsChange(columns.filter((item) => item.id !== column.id)); }}><Trash2 />Delete</DropdownMenuItem>}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="min-h-12 space-y-1.5">{columnTasks.map(({ task, index }) => <article key={index} draggable onDragStart={(event) => { setDraggedIndex(index); event.dataTransfer.effectAllowed = "move"; event.dataTransfer.setData("text/plain", String(index)); }} onDragEnd={() => { setDraggedIndex(null); setDragOver(null); }} className={`rounded-lg border border-border/70 bg-card px-3 py-2.5 ${draggedIndex === index ? "opacity-50" : ""}`}>
              <button type="button" onClick={() => onOpenTask(index)} className="block w-full text-left text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring">{task.title}</button>
              <div className="mt-2 flex items-center justify-between gap-2"><time className="text-xs text-muted-foreground">{new Date(task.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</time><img src={task.assignee === "Mohsen" ? assetPath("/profile-avatar.png") : assetPath(`/catalog-assets/agent-avatars/${task.assignee.toLowerCase()}-96.webp`)} alt={task.assignee} title={task.assignee} className="size-6 rounded-full object-cover" /></div>

            </article>)}{columnTasks.length === 0 && <p className="px-1 py-4 text-xs text-muted-foreground">No tasks</p>}</div>
          </section>;
        })}
      </div>
    </div>
  );
}
