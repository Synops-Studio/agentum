"use client";

import { assetPath } from "@/lib/asset-path";

import { useEffect, useState } from "react";
import { CalendarDays, CheckCircle2, Circle, Send, UserRound, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProjectTask, TaskColumn } from "@/components/workspace/project-detail-workspace";

export function ProjectTaskDetails({ task, taskIndex, columns, closing, onChange, onClose }: { columns: TaskColumn[]; task: ProjectTask; taskIndex: number; closing: boolean; onChange: (task: ProjectTask) => void; onClose: () => void }) {
  const [comment, setComment] = useState("");
  useEffect(() => { setComment(""); }, [taskIndex]);
  const comments = task.comments ?? [];

  return (
    <aside aria-label="Task details" data-closing={closing || undefined} className="task-details-panel fixed inset-0 z-[60] flex min-h-0 flex-col overflow-hidden border-l border-border/60 bg-[var(--workspace-canvas)] text-sm md:absolute md:inset-y-0 md:left-auto md:right-0 md:top-0 md:z-40 md:h-full md:w-[360px]">
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 px-5">
          <span className="text-sm font-medium text-muted-foreground">Task</span>
          <button type="button" onClick={onClose} aria-label="Close task details" className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"><X className="size-4" /></button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6">
          <h2 className="break-words text-lg font-semibold leading-7">{task.title}</h2>

          <div className="mt-6 space-y-1">
            <label className="grid min-h-10 grid-cols-[7rem_minmax(0,1fr)] items-center gap-2 text-sm">
              <span className="flex items-center gap-2 text-muted-foreground">{task.done ? <CheckCircle2 className="size-4" /> : <Circle className="size-4" />}Status</span>
              <select aria-label="Status" value={task.status ?? (task.done ? "done" : "todo")} onChange={(event) => {
                const status = event.target.value;
                onChange({ ...task, status, done: status === "done" });
              }} className="h-8 min-w-0 w-fit max-w-full rounded-lg bg-surface-muted px-2.5 text-xs font-medium text-foreground focus-visible:outline-2 focus-visible:outline-ring">{columns.map((column) => <option key={column.id} value={column.id}>{column.label}</option>)}</select>
            </label>
            <label className="grid min-h-10 grid-cols-[7rem_minmax(0,1fr)] items-center gap-2 text-sm">
              <span className="flex items-center gap-2 text-muted-foreground"><UserRound className="size-4" />Assignee</span>
              <span className="flex min-w-0 items-center gap-2"><img src={task.assignee === "Mohsen" ? assetPath("/profile-avatar.png") : assetPath(`/catalog-assets/agent-avatars/${task.assignee.toLowerCase()}-96.webp`)} alt="" className="size-6 shrink-0 rounded-full object-cover" /><select aria-label="Assignee" value={task.assignee} onChange={(event) => onChange({ ...task, assignee: event.target.value })} className="h-8 min-w-0 max-w-full rounded-lg bg-transparent pr-1 text-sm focus-visible:outline-2 focus-visible:outline-ring"><option>Mohsen</option><option>Sara</option><option>Armin</option></select></span>
            </label>
            <div className="grid min-h-10 grid-cols-[7rem_minmax(0,1fr)] items-center gap-2 text-sm"><span className="flex items-center gap-2 text-muted-foreground"><CalendarDays className="size-4" />Date</span><span>{new Date(task.date).toLocaleDateString("en-US", { dateStyle: "medium" })}</span></div>
          </div>

          <div className="my-6 border-t border-border/60" />
          <label className="block"><span className="text-sm font-semibold">Description</span><textarea rows={4} value={task.description ?? ""} onChange={(event) => onChange({ ...task, description: event.target.value })} placeholder="Add a description…" className="mt-2 w-full resize-y rounded-lg bg-transparent px-1 py-2 text-sm leading-6 placeholder:text-muted-foreground hover:bg-muted/50 focus:bg-muted/50 focus-visible:outline-2 focus-visible:outline-ring" /></label>

          <section aria-label="Task comments" className="mt-6 border-t border-border/60 pt-6">
            <h3 className="text-sm font-semibold">Comments <span className="ml-1 text-xs font-normal text-muted-foreground">{comments.length}</span></h3>
            {comments.length ? <ul className="mt-4 space-y-5">{comments.map((item) => <li key={item.id} className="flex gap-3"><img src={assetPath("/profile-avatar.png")} alt="" className="size-8 shrink-0 rounded-full object-cover" /><div className="min-w-0"><div className="flex flex-wrap items-baseline gap-2"><span className="text-sm font-medium">{item.author}</span><time dateTime={item.createdAt} className="text-xs text-muted-foreground">{new Date(item.createdAt).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</time></div><p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-muted-foreground">{item.text}</p></div></li>)}</ul> : <p className="mt-3 text-sm text-muted-foreground">No comments yet.</p>}
          </section>
        </div>
        <form className="border-t border-border/60 p-4" onSubmit={(event) => {
          event.preventDefault();
          const text = comment.trim();
          if (!text) return;
          onChange({ ...task, comments: [...comments, { id: crypto.randomUUID(), author: "Mohsen", text, createdAt: new Date().toISOString() }] });
          setComment("");
        }}>
          <div className="flex items-end gap-2 rounded-2xl border border-border bg-popover/70 p-2"><textarea aria-label="Comment" rows={2} value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Write a comment…" className="min-w-0 flex-1 resize-none bg-transparent px-1 py-1 text-sm outline-none placeholder:text-muted-foreground" /><Button type="submit" size="icon-sm" aria-label="Post comment" disabled={!comment.trim()} className="shrink-0 rounded-full"><Send className="size-4" /></Button></div>
        </form>
    </aside>
  );
}
