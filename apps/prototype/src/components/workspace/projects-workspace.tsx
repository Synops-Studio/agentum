"use client";

import { useWorkspaceRouter } from "@/lib/workspace-router";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { BookOpen, ChevronRight, Headset, Layers, Megaphone, Rocket, Search, Workflow, type LucideIcon } from "lucide-react";
import { initialProjectTasks, ProjectDetailWorkspace, type ProjectTask, type TaskColumn } from "@/components/workspace/project-detail-workspace";
import { defaultTaskColumns } from "@/components/workspace/project-task-board";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

const filters = ["All", "Created by me", "Shared with me", "Archived"] as const;
type Filter = (typeof filters)[number];

export type Project = {
  id: string;
  name: string;
  description: string;
  scope: Exclude<Filter, "All">;
  Icon?: LucideIcon;
  color: string;
  instructions?: string;
  memoryMode?: "default" | "project_only";
  privacyMode?: boolean;
};

export const sampleProjects: Project[] = [
  { id: "agentum", name: "Agentum Preview", description: "Prototype the workspace, review interaction details, and collect feedback.", scope: "Created by me", Icon: Layers, color: "#7c3aed" },
  { id: "support", name: "Customer Support", description: "Build reply templates and organize common customer questions.", scope: "Shared with me", Icon: Headset, color: "#0f766e" },
  { id: "raino", name: "Raino Academy", description: "Plan the course catalog and student onboarding experience.", scope: "Created by me", Icon: BookOpen, color: "#2563eb" },
  { id: "launch", name: "Product Launch", description: "Coordinate release notes, announcement copy, and launch assets.", scope: "Shared with me", Icon: Rocket, color: "#be185d" },
  { id: "synops", name: "SynOps Knowledge Base", description: "Organize internal references and track document updates.", scope: "Created by me", Icon: Workflow, color: "#047857" },
  { id: "brand", name: "Brand Refresh", description: "Collect past campaign concepts and approved brand assets.", scope: "Archived", Icon: Megaphone, color: "#b45309" },
];

export function ProjectsWorkspace({ created, onCreate, initialProject, overrides, onUpdate, unreadChats, onReadChat, projectTasks, onProjectTasksChange, projectColumns, onProjectColumnsChange }: { projectColumns: Record<string, TaskColumn[]>; onProjectColumnsChange: (projectId: string, columns: TaskColumn[]) => void; projectTasks: Record<string, ProjectTask[]>; onProjectTasksChange: (projectId: string, tasks: ProjectTask[]) => void; unreadChats: Record<string, string[]>; onReadChat: (projectId: string, title: string) => void; created: Project[]; onCreate: (project: Project) => void; initialProject?: Project | null; overrides: Record<string, Project>; onUpdate: (project: Project) => void }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const pathname = usePathname();
  const router = useWorkspaceRouter();
  const projectId = pathname.split("/")[2];
  const selected = projectId ? [...created, ...sampleProjects].map((project) => overrides[project.id] ?? project).find((project) => project.id === decodeURIComponent(projectId)) ?? null : null;
  const search = query.trim().toLowerCase();
  const projects = [...created, ...sampleProjects].map((project) => overrides[project.id] ?? project).filter((project) => {
    const matchesScope = filter === "All" ? project.scope !== "Archived" : filter === project.scope;
    return matchesScope && `${project.name} ${project.description}`.toLowerCase().includes(search);
  });

  if (projectId && !selected) return <div className="mx-auto max-w-[800px] px-8 pt-16 text-sm text-muted-foreground">Project not found. <button onClick={() => router.push("/projects")} className="underline">All projects</button></div>;

  if (selected) return <ProjectDetailWorkspace key={selected.id} project={overrides[selected.id] ?? selected} columns={projectColumns[selected.id] ?? defaultTaskColumns} onColumnsChange={(columns) => onProjectColumnsChange(selected.id, columns)} tasks={projectTasks[selected.id] ?? initialProjectTasks(overrides[selected.id] ?? selected)} onTasksChange={(tasks) => onProjectTasksChange(selected.id, tasks)} unreadChats={unreadChats[selected.id] ?? []} onReadChat={(title) => onReadChat(selected.id, title)} onUpdate={onUpdate} onBack={() => router.push("/projects")} />;

  return (
    <main className="mx-auto w-full max-w-[800px] px-3 pb-12 pt-5 md:px-8 md:pt-24 md:[@media(max-height:499px)]:pt-6">
      <PageHeader
        title={<h1 className="text-base font-semibold md:text-2xl md:tracking-tight">Projects</h1>}
        description="Organize related work in one place."
        search={
          <InputGroup className="h-9 rounded-full border-border bg-popover/70">
            <InputGroupAddon className="ps-3"><Search aria-hidden="true" /></InputGroupAddon>
            <InputGroupInput type="search" aria-label="Search projects" placeholder="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} />
          </InputGroup>
        }
        actions={<Button type="button" className="h-9 rounded-full px-3" onClick={() => { setName(""); setDescription(""); setCreating(true); }}>Add</Button>}
      />

      <div role="group" aria-label="Project filters" className="mt-4 flex gap-1 overflow-x-auto pb-1 md:mt-5">
        {filters.map((value) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className="h-8 shrink-0 rounded-full px-2.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring aria-pressed:bg-selected aria-pressed:text-foreground sm:px-3 sm:text-sm">
            {value}
          </button>
        ))}
      </div>

      <section aria-label="Project list" className="mt-3">
        {projects.length ? (
          <ul className="divide-y divide-border/70">
            {projects.map(({ Icon = Layers, ...project }) => (
              <li key={project.id}>
                <button type="button" className="flex min-h-[4.5rem] w-full items-center gap-3 rounded-lg px-2 py-3 text-start hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring sm:px-3" onClick={() => router.push(`/projects/${encodeURIComponent(project.id)}`)}>
                  <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-2xl" style={{ color: project.color, backgroundColor: `color-mix(in srgb, ${project.color} 12%, var(--card))` }}><Icon className="size-5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{project.name}</span>
                    {project.description ? <span className="mt-0.5 line-clamp-2 text-xs leading-4 text-muted-foreground">{project.description}</span> : null}
                  </span>
                  <span className={cn("shrink-0 rounded-full bg-surface-muted px-2 py-1 text-[11px] text-muted-foreground", project.scope === "Created by me" && "hidden sm:inline")}>{project.scope === "Created by me" ? "Owned" : project.scope === "Shared with me" ? "Shared" : "Archived"}</span>
                  <span className="grid size-2 shrink-0 place-items-center">{(unreadChats[project.id]?.length ?? 0) > 0 && <span role="status" aria-label="Unread activity" className="size-2 rounded-full bg-primary" />}</span>
                  <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                </button>
              </li>
            ))}
          </ul>
        ) : <p role="status" className="py-12 text-center text-sm text-muted-foreground">{search ? "No projects match your search." : "No projects in this view."}</p>}
      </section>

      <Dialog open={creating} onOpenChange={setCreating}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New project</DialogTitle>
            <DialogDescription>Give the project a name and an optional description.</DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={(event) => {
            event.preventDefault();
            const projectName = name.trim();
            if (!projectName) return;
            onCreate({ id: crypto.randomUUID(), name: projectName, description: description.trim(), scope: "Created by me", color: "#7c3aed" });
            setFilter("All");
            setQuery("");
            setCreating(false);
          }}>
            <label className="block space-y-1.5 text-sm"><span>Project name</span><Input required value={name} onChange={(event) => setName(event.target.value)} maxLength={100} /></label>
            <label className="block space-y-1.5 text-sm"><span>Description</span><Input value={description} onChange={(event) => setDescription(event.target.value)} maxLength={250} /></label>
            <DialogFooter><Button type="submit" disabled={!name.trim()}>Add</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

    </main>
  );
}
