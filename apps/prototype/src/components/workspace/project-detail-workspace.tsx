"use client";

import { useWorkspaceRouter } from "@/lib/workspace-router";

import { assetPath } from "@/lib/asset-path";

import { useEffect, useRef, useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { usePathname } from "next/navigation";
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, Circle, CircleCheck, FileText, MessageSquare, Settings2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Composer } from "@/components/conversation/composer";
import { ContextActions } from "@/app/chatsimulation/context-actions";
import { ComposerTools } from "@/app/chatsimulation/composer-tools";
import { CustomizationCatalogGroup } from "@/components/workspace/customization-catalog-group";
import { knowledgeCatalogEntries } from "@/components/workspace/customization-workspace";
import { ProjectTaskBoard } from "@/components/workspace/project-task-board";
import { ProjectTaskDetails } from "@/components/workspace/project-task-details";
import { ProjectSettings } from "@/components/workspace/project-settings";
import { ProjectDrive } from "@/components/workspace/project-drive";
import type { Project } from "@/components/workspace/projects-workspace";

const tabs = ["Overview", "Chats", "Tasks", "Drive", "Knowledge", "Analytics"] as const;
type Tab = (typeof tabs)[number];

export const sampleContent: Record<string, { chats: string[]; files: string[]; knowledge: string[] }> = {
  agentum: { chats: ["Workspace design review", "Customization feedback", "Preview implementation"], files: ["Workspace notes.md", "Design references.pdf", "Release checklist.md"], knowledge: ["Product docs", "Design system"] },
  support: { chats: ["Customer response guidelines", "Common onboarding questions", "Support handoff"], files: ["Support playbook.pdf", "Response templates.md"], knowledge: ["Customer FAQ", "Troubleshooting guides"] },
  raino: { chats: ["Course catalog planning", "Student onboarding", "Learning experience"], files: ["Course outline.pdf", "Launch planning.md"], knowledge: ["Academy handbook", "Course guidelines"] },
  launch: { chats: ["Launch announcement", "Release checklist", "Campaign planning"], files: ["Launch brief.pdf", "Announcement draft.md"], knowledge: ["Brand guidelines", "Product docs"] },
  synops: { chats: ["Knowledge base structure", "Document updates", "Team references"], files: ["Operations overview.md", "Team handbook.pdf"], knowledge: ["Engineering handbook", "Operations runbooks"] },
  brand: { chats: ["Brand direction", "Campaign review"], files: ["Brand brief.pdf", "Campaign archive.md"], knowledge: ["Brand guidelines"] },
};

const projectOverviews: Record<string, { purpose: string; scope: string[]; workingNotes: string[] }> = {
  agentum: {
    purpose: "Shape a clear, consistent workspace for Agentum. This project brings together the interface concepts, decisions, and feedback used to refine the product experience.",
    scope: ["Explore navigation and key workspace flows.", "Develop the Library, Customization, Studio, and project views.", "Review desktop and mobile layouts against real usage scenarios."],
    workingNotes: ["Use the project conversations and design references before proposing changes.", "Keep terminology and interactions consistent across the workspace.", "Record decisions and open questions in the project files."],
  },
  support: {
    purpose: "Help the team respond to customers consistently and resolve issues with clear ownership.",
    scope: ["Organize common questions and troubleshooting guidance.", "Maintain response templates and escalation paths.", "Improve the handoff between automated assistance and the support team."],
    workingNotes: ["Use the customer FAQ and support playbook as references.", "Escalate questions that need account-specific decisions."],
  },
  raino: {
    purpose: "Plan an accessible learning experience for Raino Academy, from discovering courses to getting started as a student.",
    scope: ["Structure the course catalog and learning journeys.", "Explore course discovery and student onboarding.", "Gather and organize product and content requirements."],
    workingNotes: ["Use the academy handbook and course guidelines for context.", "Keep decisions grounded in the materials available to the team."],
  },
  launch: {
    purpose: "Coordinate the work needed to prepare and communicate a product release.",
    scope: ["Organize launch planning and ownership.", "Prepare release notes and announcement materials.", "Review campaign assets and outstanding decisions."],
    workingNotes: ["Use the current product documentation and brand guidelines.", "Keep launch dates and claims aligned with the latest project materials."],
  },
  synops: {
    purpose: "Keep team knowledge and operational references organized and easy to find.",
    scope: ["Structure internal documentation and runbooks.", "Review existing material and track updates.", "Make references easier to use across teams."],
    workingNotes: ["Consult the engineering handbook and operations runbooks.", "Keep source links and decision history with the relevant documents."],
  },
  brand: {
    purpose: "Bring together the references and decisions behind the brand refresh.",
    scope: ["Review existing brand and campaign materials.", "Collect visual and messaging directions.", "Keep approved assets and feedback organized."],
    workingNotes: ["Use the brand guidelines as the shared reference.", "Keep archived concepts distinguishable from approved work."],
  },
};

export type ProjectTaskStatus = string;
export type TaskColumn = { id: string; label: string };
export type ProjectTask = { title: string; done: boolean; status?: ProjectTaskStatus; assignee: string; date: string; description?: string; comments?: { id: string; author: string; text: string; createdAt: string }[] };
export function initialProjectTasks(project: Project): ProjectTask[] {
  if (!sampleContent[project.id]) return [];
  const today = new Date();
  return [
    { title: `Review ${project.name} priorities`, done: false, assignee: "Mohsen", date: today.toDateString() },
    { title: "Gather feedback from the team", done: false, status: "in_progress", assignee: "Sara", date: today.toDateString() },
    { title: "Prepare project brief", done: true, assignee: "Armin", date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1).toDateString() },
  ];
}

export function ProjectDetailWorkspace({ project, onBack, onUpdate, unreadChats, onReadChat, tasks, onTasksChange, columns, onColumnsChange }: { columns: TaskColumn[]; onColumnsChange: (columns: TaskColumn[]) => void; project: Project; onBack: () => void; onUpdate: (project: Project) => void; unreadChats: string[]; onReadChat: (title: string) => void; tasks: ProjectTask[]; onTasksChange: (tasks: ProjectTask[]) => void }) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const pathname = usePathname();
  const router = useWorkspaceRouter();
  const tabSlug = pathname.split("/")[3]?.toLowerCase();
  const tab = tabs.find((item) => item.toLowerCase() === tabSlug) ?? "Overview";
  function setTab(value: Tab) {
    const base = `/projects/${encodeURIComponent(project.id)}`;
    router.push(value === "Overview" ? base : `${base}/${value.toLowerCase()}`);
  }
  const [draft, setDraft] = useState("");
  const [analyticsPeriod, setAnalyticsPeriod] = useState("Last 7 days");
  const [selectedDate, setSelectedDate] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [taskDialogOpen, setTaskDialogOpen] = useState(false);
  const [selectedTaskIndex, setSelectedTaskIndex] = useState<number | null>(null);
  const [taskPanelClosing, setTaskPanelClosing] = useState(false);
  const taskPanelTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (taskPanelTimer.current) clearTimeout(taskPanelTimer.current); }, []);
  function openTask(index: number) {
    if (taskPanelTimer.current) clearTimeout(taskPanelTimer.current);
    setTaskPanelClosing(false);
    setSelectedTaskIndex(index);
  }
  function closeTask() {
    if (taskPanelClosing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setSelectedTaskIndex(null); return; }
    setTaskPanelClosing(true);
    taskPanelTimer.current = setTimeout(() => { setSelectedTaskIndex(null); setTaskPanelClosing(false); }, 240);
  }
  const [taskTitle, setTaskTitle] = useState("");
  const [taskAssignee, setTaskAssignee] = useState("Mohsen");
  const [newChats, setNewChats] = useState<string[]>([]);
  const [opened, setOpened] = useState<string | null>(null);
  const content = sampleContent[project.id] ?? { chats: [], files: [], knowledge: [] };
  const chats = [...newChats, ...content.chats];
  const chatParticipants = (title: string) => {
    const index = content.chats.indexOf(title);
    if (index === 1) return [
      { name: "Mohsen", image: assetPath("/profile-avatar.png") },
      { name: "Sara", image: assetPath("/catalog-assets/agent-avatars/sara-96.webp") },
      { name: "Reza", image: assetPath("/catalog-assets/agent-avatars/reza-96.webp") },
    ];
    return [
      { name: "Mohsen", image: assetPath("/profile-avatar.png") },
      { name: index === 2 ? "Kian" : "Sara", image: assetPath(`/catalog-assets/agent-avatars/${index === 2 ? "kian" : "sara"}-96.webp`) },
    ];
  };
  const overview = projectOverviews[project.id];
  const periodScale: Record<string, number> = { "Today": 1, "Last 7 days": 7, "This month": new Date().getDate(), "Last month": new Date(new Date().getFullYear(), new Date().getMonth(), 0).getDate(), "Last 6 months": 182, "Last year": 365 };
  const scale = periodScale[analyticsPeriod];
  const usage = { messages: scale * 8, runs: scale * 3, input: scale * 2700, output: scale * 1000 };
  const formatTokens = (value: number) => value >= 1000 ? `${(value / 1000).toFixed(1)}K` : String(value);
  const chartValues = analyticsPeriod === "Today" ? [2, 4, 8, 6, 9, 5, 3] : [5, 7, 6, 8, 9, 7, 10];

  return (
    <div className="min-h-dvh w-full">
      <div className="sticky top-0 z-30 flex h-14 w-full items-center bg-[var(--workspace-canvas)] px-4 md:px-6">
        <button type="button" onClick={onBack} className="inline-flex h-9 items-center gap-2 rounded-md px-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"><ArrowLeft className="size-4" />Projects</button>
      </div>
    <div className="flex min-w-0 items-start">
    <main className="mx-auto flex min-h-[calc(100dvh-3.5rem)] min-w-0 flex-1 w-full max-w-[800px] flex-col px-3 pb-28 pt-8 md:px-8 md:pb-6 md:pt-12">
      <header className="flex items-start gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl" style={{ color: project.color, backgroundColor: `color-mix(in srgb, ${project.color} 12%, var(--card))` }}>{project.Icon ? <project.Icon className="size-6" /> : <BookOpen className="size-6" />}</span>
        <div className="min-w-0"><h1 className="text-xl font-semibold tracking-tight md:text-2xl">{project.name}</h1><p className="mt-1 text-sm text-muted-foreground">{project.description || "Your project workspace."}</p></div>
        {project.scope === "Shared with me" && (
          <div className="ml-auto flex shrink-0 items-center -space-x-2" aria-label="Project members">
            {[
              { name: "Mohsen", image: assetPath("/profile-avatar.png") },
              { name: "Sara", image: assetPath("/catalog-assets/agent-avatars/sara-96.webp") },
              { name: "Reza", image: assetPath("/catalog-assets/agent-avatars/reza-96.webp") },
            ].map((member) => <img key={member.name} src={member.image} alt={member.name} title={member.name} className="size-8 rounded-full object-cover ring-2 ring-[var(--workspace-canvas)]" />)}
            <span className="grid size-8 place-items-center rounded-full bg-surface-muted text-xs font-medium text-muted-foreground ring-2 ring-[var(--workspace-canvas)]" title="2 more members" aria-label="2 more members">+2</span>
          </div>
        )}
        <button type="button" aria-label="Project settings" onClick={() => setSettingsOpen(true)} className={`${project.scope === "Shared with me" ? "ml-2" : "ml-auto"} grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring`}><Settings2 className="size-4" /></button>
      </header>
      {settingsOpen && <ProjectSettings project={project} open={settingsOpen} onOpenChange={setSettingsOpen} onSave={onUpdate} />}

      <Tabs.Root value={tab} onValueChange={(value) => { if (tabs.includes(value as Tab)) setTab(value as Tab); setOpened(null); }} className="mt-7 flex min-h-0 flex-1 flex-col">
        <Tabs.List activateOnFocus aria-label="Project sections" className="flex min-w-0 gap-0.5 overflow-x-auto rounded-full border border-border bg-popover/70 p-1 [scrollbar-width:none] sm:gap-1 md:gap-2 md:rounded-none md:border-0 md:bg-transparent md:p-0">
          {tabs.map((value) => <Tabs.Tab key={value} value={value} className="min-h-9 shrink-0 whitespace-nowrap rounded-full px-2 text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring data-active:bg-selected data-active:text-foreground sm:px-3 sm:text-sm md:min-h-8 md:px-4">{value}</Tabs.Tab>)}
        </Tabs.List>
      <section aria-label={tab} className="min-w-0 flex-1 pt-6">
        {tab === "Overview" && (
          <article className="max-w-2xl space-y-8 pb-8 text-sm leading-7">
            <section>
              <h2 className="mb-2 text-base font-semibold">About this project</h2>
              <p className="text-muted-foreground">{overview?.purpose || project.description || "A shared workspace for this project."}</p>
            </section>
            {overview && <>
              <section>
                <h2 className="mb-2 text-base font-semibold">What we’re working on</h2>
                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">{overview.scope.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
              <section>
                <h2 className="mb-2 text-base font-semibold">Working notes</h2>
                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">{overview.workingNotes.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
            </>}
            {project.instructions && <section><h2 className="mb-2 text-base font-semibold">Project instructions</h2><p className="whitespace-pre-wrap text-muted-foreground">{project.instructions}</p></section>}
            <section>
              <h2 className="mb-2 text-base font-semibold">Project resources</h2>
              <p className="text-muted-foreground">Conversations, files, and knowledge bases are organized in this project. Use the tabs above to find the context and materials you need.</p>
            </section>
          </article>
        )}
        {tab === "Analytics" && (
          <section aria-label="Project analytics" className="space-y-9">
            <div className="flex items-start justify-between gap-3"><div><h2 className="text-sm font-semibold">Project analytics</h2><p className="mt-1 text-xs text-muted-foreground">Activity and usage across the project</p></div><select aria-label="Analytics date range" value={analyticsPeriod} onChange={(event) => setAnalyticsPeriod(event.target.value)} className="h-9 shrink-0 rounded-full border border-border bg-popover px-3 text-xs text-foreground focus-visible:outline-2 focus-visible:outline-ring">{Object.keys(periodScale).map((period) => <option key={period}>{period}</option>)}</select></div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
              {[
                { label: "Total tokens", count: formatTokens(usage.input + usage.output), detail: `${formatTokens(usage.input)} input · ${formatTokens(usage.output)} output` },
                { label: "Messages", count: String(usage.messages), detail: `Across ${chats.length} conversations` },
                { label: "Tasks completed", count: `${tasks.filter(task => task.done).length} / ${tasks.length}`, detail: `${tasks.filter(task => !task.done).length} open` },
                { label: "Active members", count: "3", detail: "People and agents" },
              ].map(({ label, count, detail }) => <div key={label} className="min-w-0 border-l border-border pl-3 first:border-0 first:pl-0"><span className="block text-xs text-muted-foreground">{label}</span><span className="mt-2 block text-xl font-semibold tabular-nums">{count}</span><span className="mt-1 block text-xs text-muted-foreground">{detail}</span></div>)}
            </div>

            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><h2 className="text-sm font-semibold">Activity over time</h2><p className="mt-1 text-xs text-muted-foreground">Messages and agent runs · {analyticsPeriod.toLowerCase()}</p></div>
                <div className="flex gap-4 text-xs text-muted-foreground"><span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-foreground/75" />Messages</span><span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-foreground/25" />Agent runs</span></div>
              </div>
              <div className="relative mt-5">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col justify-between"><span className="border-t border-border/60" /><span className="border-t border-border/60" /><span className="border-t border-border/60" /></div>
                <div className="relative grid h-36 grid-cols-7 items-end gap-3" role="img" aria-label={`Messages and agent runs, ${analyticsPeriod.toLowerCase()}`}>
                  {chartValues.map((value, index) => <div key={index} className="flex h-full items-end justify-center gap-1"><span className="w-3 max-w-[35%] rounded-t-sm bg-foreground/75" style={{height:`${value * 9}%`}} /><span className="w-3 max-w-[35%] rounded-t-sm bg-foreground/25" style={{height:`${value * 3}%`}} /></div>)}
                </div>
              </div>
              <div className="mt-2 grid grid-cols-7 gap-3 text-center text-xs text-muted-foreground">{(analyticsPeriod === "Today" ? ["00", "04", "08", "12", "16", "20", "24"] : ["1", "2", "3", "4", "5", "6", "7"]).map(day => <span key={day}>{day}</span>)}</div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
              <div>
                <h2 className="text-sm font-semibold">Task progress</h2><p className="mt-1 text-xs text-muted-foreground">Current project tasks</p>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-foreground/70" style={{width: tasks.length ? `${tasks.filter(task => task.done).length / tasks.length * 100}%` : "0%"}} /></div>
                <div className="mt-3 flex justify-between text-xs text-muted-foreground"><span>{tasks.filter(task => task.done).length} completed</span><span>{tasks.filter(task => !task.done).length} open</span></div>
                <div className="mt-5 flex items-center justify-between border-t border-border py-3 text-xs"><span className="text-muted-foreground">Completion rate</span><span className="font-medium tabular-nums">{tasks.length ? Math.round(tasks.filter(task => task.done).length / tasks.length * 100) : 0}%</span></div>
              </div>
              <div>
                <h2 className="text-sm font-semibold">Token usage</h2><p className="mt-1 text-xs text-muted-foreground">{formatTokens(usage.input + usage.output)} total tokens</p>
                <div className="mt-4 space-y-3">{[{label:"Input tokens",value:formatTokens(usage.input),width:"73%"},{label:"Output tokens",value:formatTokens(usage.output),width:"27%"}].map(item => <div key={item.label}><div className="mb-1.5 flex justify-between text-xs"><span className="text-muted-foreground">{item.label}</span><span className="tabular-nums">{item.value}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-foreground/60" style={{width:item.width}} /></div></div>)}</div>
                <div className="mt-5 flex items-center justify-between border-t border-border py-3 text-xs"><span className="text-muted-foreground">Agent runs</span><span className="font-medium tabular-nums">{usage.runs}</span></div>
              </div>
            </div>

            <div>
              <div className="mb-3"><h2 className="text-sm font-semibold">Member activity</h2><p className="mt-1 text-xs text-muted-foreground">Contributions across the project</p></div>
              <div className="grid grid-cols-[minmax(0,1fr)_4rem_4rem_4rem] gap-2 border-b border-border px-2 py-2 text-right text-xs text-muted-foreground"><span className="text-left">Member</span><span>Messages</span><span>Tasks</span><span>Tokens</span></div>
              <div className="divide-y divide-border/70">
                {[
                  {name:"Mohsen", image:assetPath("/profile-avatar.png"), role:"Member", messages:String(Math.round(usage.messages * 0.39)), tasks:"2", tokens:formatTokens(Math.round((usage.input + usage.output) * 0.34))},
                  {name:"Sara", image:assetPath("/catalog-assets/agent-avatars/sara-96.webp"), role:"Member", messages:String(Math.round(usage.messages * 0.30)), tasks:"1", tokens:formatTokens(Math.round((usage.input + usage.output) * 0.26))},
                  {name:"Armin", image:assetPath("/catalog-assets/agent-avatars/armin-96.webp"), role:"Agent", messages:String(usage.messages - Math.round(usage.messages * 0.39) - Math.round(usage.messages * 0.30)), tasks:"0", tokens:formatTokens(Math.round((usage.input + usage.output) * 0.40))},
                ].map(member => <div key={member.name} className="grid min-h-14 grid-cols-[minmax(0,1fr)_4rem_4rem_4rem] items-center gap-2 px-2 text-right text-xs tabular-nums"><span className="flex min-w-0 items-center gap-2 text-left"><img src={member.image} alt="" className="size-8 shrink-0 rounded-full object-cover" /><span className="min-w-0"><span className="block truncate text-sm font-medium">{member.name}</span><span className="block text-xs text-muted-foreground">{member.role}</span></span></span><span>{member.messages}</span><span>{member.tasks}</span><span>{member.tokens}</span></div>)}
              </div>
            </div>
          </section>
        )}
        {tab === "Tasks" && (
          <>
          <div className="mb-5 flex justify-end"><Button type="button" size="sm" variant="outline" className="h-8 rounded-full" onClick={() => { setTaskTitle(""); setTaskAssignee("Mohsen"); setTaskDialogOpen(true); }}>Add task</Button></div>
          <div className="grid gap-8 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-10">
            <div className="min-w-0">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold">{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h2>
                <div className="flex gap-1">
                  {[-1, 1].map((offset) => <button key={offset} type="button" aria-label={offset < 0 ? "Previous month" : "Next month"} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + offset, 1))} className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">{offset < 0 ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}</button>)}
                </div>
              </div>
              <div className="grid grid-cols-7 text-center">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => <span key={day} className="py-2 text-[11px] font-medium text-muted-foreground">{day}</span>)}
                {Array.from({ length: month.getDay() }, (_, index) => <span key={`empty-${index}`} />)}
                {Array.from({ length: new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate() }, (_, index) => {
                  const date = new Date(month.getFullYear(), month.getMonth(), index + 1);
                  const hasTasks = tasks.some((task) => task.date === date.toDateString());
                  return <button key={index} type="button" aria-label={date.toLocaleDateString("en-US", { dateStyle: "full" })} aria-pressed={selectedDate.toDateString() === date.toDateString()} onClick={() => setSelectedDate(date)} className="relative mx-auto grid size-9 place-items-center rounded-full text-xs text-foreground hover:bg-muted aria-pressed:bg-foreground aria-pressed:font-semibold aria-pressed:text-background focus-visible:outline-2 focus-visible:outline-ring">{index + 1}{hasTasks && <span aria-hidden="true" className="absolute bottom-1 size-1 rounded-full bg-primary [[aria-pressed=true]_&]:bg-background" />}</button>;
                })}
              </div>
            </div>
            <div className="min-w-0">
              <div className="mb-2 flex min-h-8 items-center justify-between gap-2">
                <h2 className="text-sm font-semibold">{selectedDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</h2>
              </div>
              {tasks.some((task) => task.date === selectedDate.toDateString()) ? <ul className="divide-y divide-border/70">
                {tasks.map((task, index) => task.date === selectedDate.toDateString() && <li key={index} className="flex min-h-12 items-center gap-2 rounded-lg px-2 py-1 hover:bg-muted">
                  <button type="button" aria-label={`${task.done ? "Mark as to do" : "Mark as done"}: ${task.title}`} aria-pressed={task.done} onClick={() => onTasksChange(tasks.map((item, itemIndex) => itemIndex === index ? { ...item, done: !item.done, status: item.done ? "todo" : "done" } : item))} className="grid size-8 shrink-0 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring">
                    {task.done ? <CircleCheck className="size-5 text-emerald-600" /> : <Circle className="size-5 text-muted-foreground" />}
                  </button>
                  <button type="button" onClick={() => openTask(index)} className="flex min-h-10 min-w-0 flex-1 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-ring">
                    <span className={task.done ? "min-w-0 flex-1 text-sm text-muted-foreground line-through" : "min-w-0 flex-1 text-sm font-medium"}>{task.title}</span>
                    <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-surface-muted" title={task.assignee} aria-label={`Assigned to ${task.assignee}`}>{task.assignee === "Mohsen" ? <img src={assetPath("/profile-avatar.png")} alt="" className="size-full object-cover" /> : <img src={assetPath(`/catalog-assets/agent-avatars/${task.assignee.toLowerCase()}-96.webp`)} alt="" className="size-full object-cover" />}</span>
                  </button>
                </li>)}
              </ul> : <p className="py-8 text-center text-sm text-muted-foreground">No tasks on this day.</p>}
            </div>
          </div>
          <div className="mt-8 border-t border-border/60 pt-6">
            <ProjectTaskBoard tasks={tasks} onTasksChange={onTasksChange} columns={columns} onColumnsChange={onColumnsChange} onOpenTask={openTask} />
          </div>
          </>
        )}
        {tab === "Chats" && <>
          {opened ? (
            <div className="rounded-xl border bg-card p-4">
              <button className="text-xs text-muted-foreground hover:text-foreground" onClick={() => setOpened(null)}>All chats</button>
              <h3 className="mt-3 font-medium">{opened}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{chatParticipants(opened).length > 2 ? "Group conversation" : "Personal conversation"} · {chatParticipants(opened).map((person) => person.name).join(", ")}</p>
              <p className="mt-4 text-sm text-muted-foreground">Continue this conversation in the project.</p>
            </div>
          ) : chats.length ? (
            <ul className="divide-y divide-border/70">
              {chats.map((chat, index) => {
                const participants = chatParticipants(chat);
                return (
                  <li key={chat + index}>
                    <button onClick={() => { setOpened(chat); onReadChat(chat); }} className="relative flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left hover:bg-muted">
                      <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{chat}</span><span className="mt-1 block truncate text-xs text-muted-foreground">{index < newChats.length ? chat : "Discussion and notes for " + chat.toLowerCase()}</span></span>
                      <span className="flex shrink-0 items-center -space-x-2" aria-label={`Participants: ${participants.map((person) => person.name).join(", ")}`}>{participants.map((person) => <img key={person.name} src={person.image} alt="" title={person.name} className="size-7 rounded-full object-cover ring-2 ring-[var(--workspace-canvas)]" />)}</span>
                      <span className="w-12 shrink-0 self-center text-right text-xs text-muted-foreground">{index < newChats.length ? "Today" : ["Dec 22", "Dec 20", "Dec 18"][Math.min(index - newChats.length, 2)]}</span>
                      <span className="grid size-2 shrink-0 place-items-center">{unreadChats.includes(chat) && <span role="status" aria-label="Unread" className="size-2 rounded-full bg-primary" />}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : <p className="py-8 text-center text-sm text-muted-foreground">Start a conversation in this project.</p>}
        </>}
        {tab === "Drive" && <ProjectDrive projectName={project.name} files={content.files} />}
        {tab === "Knowledge" && (content.knowledge.length ? <CustomizationCatalogGroup group={{ label: "Knowledge bases", entries: content.knowledge.map((name) => knowledgeCatalogEntries.find((entry) => entry.name === name) ?? { name, description: `Reference materials and guides for ${project.name}.`, icon: <BookOpen />, iconColor: "#2563eb", metrics: [{ Icon: FileText, text: "5 sources" }, { Icon: Users, text: "Workspace" }] }) }} descriptionLines={2} preview={false} /> : <p className="py-8 text-center text-sm text-muted-foreground">No knowledge bases yet.</p>)}
      </section>
      </Tabs.Root>

      <Dialog open={taskDialogOpen} onOpenChange={setTaskDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add task</DialogTitle><DialogDescription>{selectedDate.toLocaleDateString("en-US", { dateStyle: "long" })}</DialogDescription></DialogHeader>
          <form className="space-y-4" onSubmit={(event) => {
            event.preventDefault();
            const title = taskTitle.trim();
            if (!title) return;
            onTasksChange([...tasks, { title, done: false, status: "todo", assignee: taskAssignee, date: selectedDate.toDateString() }]);
            setTaskDialogOpen(false);
          }}>
            <label className="block space-y-1.5 text-sm"><span>Task</span><Input autoFocus required maxLength={150} value={taskTitle} onChange={(event) => setTaskTitle(event.target.value)} placeholder="What needs to be done?" /></label>
            <label className="block space-y-1.5 text-sm"><span>Assign to</span><select value={taskAssignee} onChange={(event) => setTaskAssignee(event.target.value)} className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring"><option>Mohsen</option><option>Sara</option><option>Armin</option></select></label>
            <DialogFooter><Button type="button" variant="outline" onClick={() => setTaskDialogOpen(false)}>Cancel</Button><Button type="submit" disabled={!taskTitle.trim()}>Add task</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      {tab === "Chats" && <div id="project-composer" className="sticky bottom-20 mt-8 md:bottom-0"><Composer value={draft} onChange={setDraft} onSubmit={(event) => { event.preventDefault(); const text = draft.trim(); if (!text) return; setNewChats((current) => [text, ...current]); setDraft(""); setOpened(text); }} toolbarStart={<ContextActions />} toolbarEnd={<ComposerTools />} /></div>}
    </main>
    {tab === "Tasks" && selectedTaskIndex !== null && tasks[selectedTaskIndex] && (
      <div data-closing={taskPanelClosing || undefined} className="task-details-slot md:sticky md:top-14 md:h-[calc(100dvh-3.5rem)] md:w-[360px] md:shrink-0 md:overflow-hidden">
        <ProjectTaskDetails task={tasks[selectedTaskIndex]} taskIndex={selectedTaskIndex} columns={columns} closing={taskPanelClosing} onClose={closeTask} onChange={(updated) => onTasksChange(tasks.map((task, index) => index === selectedTaskIndex ? updated : task))} />
      </div>
    )}
    </div>
    </div>
  );
}
