"use client";

import { useState } from "react";
import { BookOpen, Folder, Headset, Layers, Rocket, Workflow, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { Project } from "@/components/workspace/projects-workspace";

const icons: { label: string; Icon: LucideIcon }[] = [
  { label: "Folder", Icon: Folder }, { label: "Layers", Icon: Layers }, { label: "Book", Icon: BookOpen },
  { label: "Support", Icon: Headset }, { label: "Launch", Icon: Rocket }, { label: "Workflow", Icon: Workflow },
];
const colors = ["#64748b", "#7c3aed", "#2563eb", "#0f766e", "#be185d", "#ea580c"];

export function ProjectSettings({ project, open, onOpenChange, onSave }: {
  project: Project;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (project: Project) => void;
}) {
  const [form, setForm] = useState(project);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85dvh] overflow-y-auto">
        <DialogHeader><DialogTitle>Project settings</DialogTitle><DialogDescription>Manage the project’s details and shared context.</DialogDescription></DialogHeader>
        <form className="space-y-5" onSubmit={(event) => {
          event.preventDefault();
          if (!form.name.trim()) return;
          onSave({ ...form, name: form.name.trim(), description: form.description.trim() });
          onOpenChange(false);
        }}>
          <label className="block space-y-1.5 text-sm"><span>Project name</span><Input required maxLength={100} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
          <label className="block space-y-1.5 text-sm"><span>Description</span><textarea rows={3} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-ring" /></label>
          <label className="block space-y-1.5 text-sm"><span>Project instructions</span><textarea rows={4} value={form.instructions ?? ""} onChange={(event) => setForm({ ...form, instructions: event.target.value })} placeholder="Add context and instructions for project conversations…" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-ring" /></label>
          <fieldset><legend className="mb-2 text-sm">Icon</legend><div className="flex flex-wrap gap-2">{icons.map(({ label, Icon }) => <button key={label} type="button" aria-label={label} aria-pressed={form.Icon === Icon} onClick={() => setForm({ ...form, Icon })} className="grid size-9 place-items-center rounded-lg border border-border hover:bg-muted aria-pressed:bg-selected focus-visible:outline-2 focus-visible:outline-ring"><Icon className="size-4" /></button>)}</div></fieldset>
          <fieldset><legend className="mb-2 text-sm">Color</legend><div className="flex flex-wrap gap-2">{colors.map((color) => <button key={color} type="button" aria-label={color} aria-pressed={form.color === color} onClick={() => setForm({ ...form, color })} className="size-8 rounded-full ring-offset-2 ring-offset-background aria-pressed:ring-2 aria-pressed:ring-foreground focus-visible:outline-2 focus-visible:outline-ring" style={{ backgroundColor: color }} />)}</div></fieldset>
          <label className="flex items-center justify-between gap-3 text-sm"><span>Memory</span><select value={form.memoryMode ?? "default"} onChange={(event) => setForm({ ...form, memoryMode: event.target.value === "project_only" ? "project_only" : "default" })} className="h-9 rounded-lg border border-border bg-background px-2 text-sm"><option value="default">Default</option><option value="project_only">Project only</option></select></label>
          <label className="flex items-center justify-between gap-3 text-sm"><span>Private project</span><input type="checkbox" checked={form.privacyMode ?? false} onChange={(event) => setForm({ ...form, privacyMode: event.target.checked })} className="size-4 accent-foreground" /></label>
          <DialogFooter><Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button type="submit" disabled={!form.name.trim()}>Save</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
