"use client";

import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Bot,
  CalendarDays,
  Check,
  ChevronRight,
  Circle,
  Clock3,
  Columns3,
  FileText,
  Flag,
  Image,
  LayoutDashboard,
  ListTodo,
  MessageSquare,
  Plus,
  Settings2,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const projects = [
  {
    id: "agentum",
    name: "Agentum",
    Icon: Bot,
    counts: { files: 8, people: 4, chats: 12, tasks: 8, milestones: 3, activity: 6 },
  },
  {
    id: "synops",
    name: "SynOps",
    Icon: Workflow,
    counts: { files: 6, people: 7, chats: 9, tasks: 6, milestones: 3, activity: 5 },
  },
  {
    id: "studio",
    name: "Image Studio",
    Icon: Image,
    counts: { files: 14, people: 2, chats: 5, tasks: 5, milestones: 2, activity: 4 },
  },
] as const;

type ProjectId = (typeof projects)[number]["id"];
type CountKey = keyof (typeof projects)[number]["counts"];
type Category = "overview" | "board" | "tasks" | "calendar" | "milestones" | "files" | "people" | "activity" | "chats" | "settings";
type ContentCategory = Extract<Category, "files" | "people" | "chats">;
type ContentItem = { title: string; detail: string; initials?: string };
type ProjectTask = {
  title: string;
  area: string;
  assignee: string;
  status: "todo" | "in-progress" | "done";
  due: string;
};
type ActivityItem = { title: string; detail: string; initials: string };
type Milestone = { title: string; detail: string; progress: number };

const projectContent: Record<ProjectId, Record<ContentCategory, ContentItem[]>> = {
  agentum: {
    files: [
      { title: "Home workspace", detail: "Design notes · Edited 12 minutes ago" },
      { title: "Conversation components", detail: "Source code · Edited yesterday" },
      { title: "Product direction", detail: "Document · Edited Monday" },
      { title: "Workspace preview.png", detail: "Image · Added Nov 28" },
    ],
    people: [
      { title: "Mohsen", detail: "Owner", initials: "M" },
      { title: "Sara Ahmadi", detail: "Product design", initials: "S" },
      { title: "Amir Ranjbar", detail: "Engineering", initials: "A" },
    ],
    chats: [
      { title: "Home workspace concept", detail: "You: Let’s start with a simple project view · 12 min ago" },
      { title: "Conversation profile", detail: "Agentum: I updated the profile layout · Yesterday" },
      { title: "Shared content tabs", detail: "You: Keep the tabs in the same container · Monday" },
    ],
  },
  synops: {
    files: [
      { title: "Operations overview", detail: "Document · Edited 2 hours ago" },
      { title: "Service map", detail: "Diagram · Edited yesterday" },
      { title: "Launch checklist", detail: "Document · Edited Tuesday" },
    ],
    people: [
      { title: "Mohsen", detail: "Owner", initials: "M" },
      { title: "Nima Karimi", detail: "Platform", initials: "N" },
      { title: "Leila Sadeghi", detail: "Operations", initials: "L" },
    ],
    chats: [
      { title: "Service map review", detail: "Nima: I added the latest deployment flow · 2 hours ago" },
      { title: "Launch readiness", detail: "You: Let’s review the checklist · Yesterday" },
    ],
  },
  studio: {
    files: [
      { title: "Profile concepts", detail: "Image collection · Edited today" },
      { title: "Workspace moodboard", detail: "Image · Edited yesterday" },
      { title: "Icon explorations", detail: "Image collection · Edited Friday" },
    ],
    people: [
      { title: "Mohsen", detail: "Owner", initials: "M" },
      { title: "Sara Ahmadi", detail: "Design", initials: "S" },
    ],
    chats: [
      { title: "Profile image direction", detail: "You: Try a quieter background · Today" },
      { title: "New icon set", detail: "Sara: I added a few options · Yesterday" },
    ],
  },
};

const projectTasks: Record<ProjectId, ProjectTask[]> = {
  agentum: [
    { title: "Build the project workspace", area: "Product", assignee: "Mohsen", status: "in-progress", due: "Today" },
    { title: "Review conversation components", area: "Design", assignee: "Sara Ahmadi", status: "todo", due: "Tomorrow" },
    { title: "Finalize shared content tabs", area: "Frontend", assignee: "Amir Ranjbar", status: "todo", due: "Dec 12" },
    { title: "Prepare release checklist", area: "Engineering", assignee: "Mohsen", status: "done", due: "Dec 4" },
  ],
  synops: [
    { title: "Confirm service ownership", area: "Operations", assignee: "Leila Sadeghi", status: "in-progress", due: "Today" },
    { title: "Review deployment flow", area: "Platform", assignee: "Nima Karimi", status: "todo", due: "Tomorrow" },
    { title: "Update launch checklist", area: "Planning", assignee: "Mohsen", status: "todo", due: "Dec 14" },
    { title: "Document current services", area: "Platform", assignee: "Nima Karimi", status: "done", due: "Dec 3" },
  ],
  studio: [
    { title: "Select profile direction", area: "Design", assignee: "Sara Ahmadi", status: "in-progress", due: "Today" },
    { title: "Prepare image references", area: "Research", assignee: "Mohsen", status: "todo", due: "Tomorrow" },
    { title: "Review icon explorations", area: "Design", assignee: "Sara Ahmadi", status: "todo", due: "Dec 13" },
    { title: "Create initial moodboard", area: "Design", assignee: "Mohsen", status: "done", due: "Dec 2" },
  ],
};

const projectMilestones: Record<ProjectId, Milestone[]> = {
  agentum: [
    { title: "Workspace foundation", detail: "Completed Dec 2", progress: 100 },
    { title: "Project management views", detail: "Target · Dec 18", progress: 55 },
    { title: "Team handoff", detail: "Target · Jan 8", progress: 20 },
  ],
  synops: [
    { title: "Service inventory", detail: "Completed Nov 30", progress: 100 },
    { title: "Operations review", detail: "Target · Dec 20", progress: 65 },
    { title: "Launch readiness", detail: "Target · Jan 12", progress: 25 },
  ],
  studio: [
    { title: "Visual direction", detail: "Target · Dec 16", progress: 70 },
    { title: "Asset handoff", detail: "Target · Jan 5", progress: 15 },
  ],
};

const projectActivity: Record<ProjectId, ActivityItem[]> = {
  agentum: [
    { title: "Sara updated Conversation components", detail: "Files · 12 minutes ago", initials: "S" },
    { title: "Mohsen added a project task", detail: "Tasks · 1 hour ago", initials: "M" },
    { title: "Amir joined the project", detail: "People · Yesterday", initials: "A" },
  ],
  synops: [
    { title: "Nima updated the Service map", detail: "Files · 2 hours ago", initials: "N" },
    { title: "Leila moved a task to In progress", detail: "Tasks · Today", initials: "L" },
    { title: "Mohsen started Launch readiness", detail: "Milestones · Yesterday", initials: "M" },
  ],
  studio: [
    { title: "Sara added profile references", detail: "Files · Today", initials: "S" },
    { title: "Mohsen completed the moodboard", detail: "Tasks · Yesterday", initials: "M" },
  ],
};

const categories: { id: Category; label: string; Icon: LucideIcon; countKey?: CountKey }[] = [
  { id: "overview", label: "Overview", Icon: LayoutDashboard },
  { id: "board", label: "Board", Icon: Columns3 },
  { id: "tasks", label: "Tasks", Icon: ListTodo, countKey: "tasks" },
  { id: "calendar", label: "Calendar", Icon: CalendarDays },
  { id: "milestones", label: "Milestones", Icon: Flag, countKey: "milestones" },
  { id: "files", label: "Files", Icon: FileText, countKey: "files" },
  { id: "people", label: "People", Icon: Users, countKey: "people" },
  { id: "activity", label: "Activity", Icon: Activity, countKey: "activity" },
  { id: "chats", label: "Chats", Icon: MessageSquare, countKey: "chats" },
  { id: "settings", label: "Settings", Icon: Settings2 },
];

const statusLabels = {
  todo: "To do",
  "in-progress": "In progress",
  done: "Done",
} as const;

export function HomeWorkspace() {
  const [selectedProjectId, setSelectedProjectId] = useState<ProjectId>("agentum");
  const [selectedCategory, setSelectedCategory] = useState<Category>("overview");
  const selectedProject = projects.find((project) => project.id === selectedProjectId) ?? projects[0];
  const tasks = projectTasks[selectedProjectId];
  const milestones = projectMilestones[selectedProjectId];
  const activityItems = projectActivity[selectedProjectId];
  const contentItems = selectedCategory === "files" || selectedCategory === "people" || selectedCategory === "chats"
    ? projectContent[selectedProjectId][selectedCategory]
    : [];

  return (
    <main className="mx-auto min-h-dvh w-full max-w-[1440px] px-5 pb-28 pt-8 md:px-8 md:pb-10 md:pt-10">
      <header className="mb-9">
        <h1 className="text-xl font-semibold tracking-tight">Home</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your projects, people, and conversations.</p>
      </header>

      <div className="flex flex-col gap-8 md:flex-row md:gap-0">
        <aside className="shrink-0 md:w-60 md:border-r md:border-foreground/10 md:pr-7">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-medium">Projects</h2>
            <button
              type="button"
              aria-label="Add project"
              className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
            >
              <Plus className="size-4" />
            </button>
          </div>

          <nav aria-label="Projects" className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:gap-1 md:overflow-visible md:pb-0">
            {projects.map((project) => {
              const isSelected = project.id === selectedProjectId;
              return (
                <button
                  key={project.id}
                  type="button"
                  aria-current={isSelected ? "page" : undefined}
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`group flex min-w-0 shrink-0 items-center gap-3 rounded-md px-2.5 py-2 text-left transition-colors md:w-full ${
                    isSelected ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <project.Icon className={`size-[18px] shrink-0 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                  <span className="min-w-0 flex-1 truncate text-sm">{project.name}</span>
                  <span className="text-xs tabular-nums text-muted-foreground">{project.counts.chats}</span>
                </button>
              );
            })}
          </nav>

          <button type="button" className="mt-4 inline-flex items-center gap-2 px-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <Plus className="size-4" />
            New project
          </button>
        </aside>

        <section aria-labelledby="project-heading" className="min-w-0 w-full flex-1 md:mx-auto md:max-w-4xl md:pl-9">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 id="project-heading" className="truncate text-lg font-semibold tracking-tight">{selectedProject.name}</h2>
            </div>
            <button type="button" className="hidden shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground sm:inline-flex">
              Open project <ArrowUpRight className="size-4" />
            </button>
          </div>

          <div className="-mx-1 mb-2 flex gap-6 overflow-x-auto border-b border-foreground/10 px-1" role="tablist" aria-label={`${selectedProject.name} sections`}>
            {categories.map(({ id, label, Icon, countKey }) => {
              const isSelected = selectedCategory === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(id)}
                  className={`relative -mb-px inline-flex shrink-0 items-center gap-2 border-b-2 py-3 text-sm transition-colors ${
                    isSelected ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="size-4" />
                  {label}
                  {countKey ? <span className="text-xs tabular-nums text-muted-foreground">{selectedProject.counts[countKey]}</span> : null}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="min-w-0 pt-2">
            {selectedCategory === "overview" ? (
              <ProjectOverview tasks={tasks} milestones={milestones} activityItems={activityItems} />
            ) : null}
            {selectedCategory === "board" ? <ProjectBoard tasks={tasks} /> : null}
            {selectedCategory === "tasks" ? <ProjectTasks tasks={tasks} /> : null}
            {selectedCategory === "calendar" ? <ProjectCalendar tasks={tasks} /> : null}
            {selectedCategory === "milestones" ? <ProjectMilestones milestones={milestones} /> : null}
            {selectedCategory === "activity" ? <ProjectActivity items={activityItems} /> : null}
            {selectedCategory === "settings" ? <ProjectSettings project={selectedProject} /> : null}
            {selectedCategory === "files" || selectedCategory === "people" || selectedCategory === "chats" ? (
              <ProjectContentList items={contentItems} category={selectedCategory} />
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}

function ProjectOverview({ tasks, milestones, activityItems }: { tasks: ProjectTask[]; milestones: Milestone[]; activityItems: ActivityItem[] }) {
  const openTasks = tasks.filter((task) => task.status !== "done").length;
  const inProgressTasks = tasks.filter((task) => task.status === "in-progress").length;
  const completedTasks = tasks.filter((task) => task.status === "done").length;

  return (
    <div className="space-y-8 pt-3">
      <div className="grid grid-cols-2 divide-x divide-y divide-foreground/10 sm:grid-cols-4 sm:divide-y-0">
        <SummaryMetric label="Open tasks" value={openTasks} />
        <SummaryMetric label="In progress" value={inProgressTasks} />
        <SummaryMetric label="Completed" value={completedTasks} />
        <SummaryMetric label="Milestones" value={milestones.length} />
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <section aria-labelledby="upcoming-tasks-heading">
          <div className="mb-2 flex items-center justify-between">
            <h3 id="upcoming-tasks-heading" className="text-sm font-medium">Upcoming tasks</h3>
            <span className="text-xs text-muted-foreground">Next up</span>
          </div>
          <div className="divide-y divide-foreground/10">
            {tasks.filter((task) => task.status !== "done").slice(0, 3).map((task) => (
              <TaskRow key={task.title} task={task} compact />
            ))}
          </div>
        </section>

        <section aria-labelledby="recent-activity-heading">
          <h3 id="recent-activity-heading" className="mb-2 text-sm font-medium">Recent activity</h3>
          <div className="divide-y divide-foreground/10">
            {activityItems.slice(0, 3).map((item) => <ActivityRow key={item.title} item={item} />)}
          </div>
        </section>
      </div>
    </div>
  );
}

function SummaryMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="px-4 py-3 first:pl-0 sm:py-1 sm:first:pl-0">
      <p className="text-xl font-medium tabular-nums">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function ProjectBoard({ tasks }: { tasks: ProjectTask[] }) {
  const columns: ProjectTask["status"][] = ["todo", "in-progress", "done"];

  return (
    <div className="grid gap-4 pt-3 sm:grid-cols-3">
      {columns.map((status) => {
        const columnTasks = tasks.filter((task) => task.status === status);
        return (
          <section key={status} aria-label={statusLabels[status]} className="min-w-0 rounded-lg border border-foreground/10 p-3">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-medium">{statusLabels[status]}</h3>
              <span className="text-xs tabular-nums text-muted-foreground">{columnTasks.length}</span>
            </div>
            <div className="space-y-2">
              {columnTasks.map((task) => (
                <article key={task.title} className="rounded-md border border-foreground/10 px-3 py-3">
                  <p className="text-sm font-medium">{task.title}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{task.area}</p>
                  <div className="mt-3 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="truncate">{task.assignee}</span>
                    <span className="shrink-0">{task.due}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function ProjectTasks({ tasks }: { tasks: ProjectTask[] }) {
  return (
    <div className="divide-y divide-foreground/10 pt-1">
      {tasks.map((task) => <TaskRow key={task.title} task={task} />)}
    </div>
  );
}

function TaskRow({ task, compact = false }: { task: ProjectTask; compact?: boolean }) {
  return (
    <div className={`flex min-w-0 items-center gap-3 py-4 ${compact ? "py-3" : ""}`}>
      <span className="grid size-5 shrink-0 place-items-center text-muted-foreground" aria-hidden="true">
        {task.status === "done" ? <Check className="size-4 text-primary" /> : <Circle className="size-4" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{task.title}</span>
        <span className="mt-1 block truncate text-xs text-muted-foreground">{task.area} · {task.assignee}</span>
      </span>
      <span className={`hidden shrink-0 rounded-full px-2 py-1 text-xs sm:inline-flex ${task.status === "in-progress" ? "bg-primary/10 text-primary" : "text-muted-foreground"}`}>
        {statusLabels[task.status]}
      </span>
      <span className="shrink-0 text-xs text-muted-foreground">{task.due}</span>
    </div>
  );
}

function ProjectCalendar({ tasks }: { tasks: ProjectTask[] }) {
  return (
    <section aria-labelledby="calendar-heading" className="pt-3">
      <div className="mb-3 flex items-center justify-between">
        <h3 id="calendar-heading" className="text-sm font-medium">Upcoming</h3>
        <span className="text-xs text-muted-foreground">December 2026</span>
      </div>
      <div className="divide-y divide-foreground/10">
        {tasks.filter((task) => task.status !== "done").map((task) => (
          <div key={task.title} className="flex min-w-0 items-center gap-4 py-4">
            <div className="w-20 shrink-0">
              <p className="text-sm font-medium">{task.due}</p>
              <p className="mt-1 text-xs text-muted-foreground">2026</p>
            </div>
            <div className="min-w-0 border-l border-foreground/10 pl-4">
              <p className="truncate text-sm font-medium">{task.title}</p>
              <p className="mt-1 truncate text-xs text-muted-foreground">{task.area} · {task.assignee}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectMilestones({ milestones }: { milestones: Milestone[] }) {
  return (
    <div className="divide-y divide-foreground/10 pt-1">
      {milestones.map((milestone) => (
        <div key={milestone.title} className="py-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-medium">{milestone.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{milestone.detail}</p>
            </div>
            <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{milestone.progress}%</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-foreground/10">
            <div className="h-full rounded-full bg-primary" style={{ width: `${milestone.progress}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectActivity({ items }: { items: ActivityItem[] }) {
  return <div className="divide-y divide-foreground/10 pt-1">{items.map((item) => <ActivityRow key={item.title} item={item} />)}</div>;
}

function ActivityRow({ item }: { item: ActivityItem }) {
  return (
    <div className="flex items-center gap-3 py-4">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-medium text-primary">{item.initials}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{item.title}</span>
        <span className="mt-1 block truncate text-xs text-muted-foreground">{item.detail}</span>
      </span>
      <Clock3 className="size-4 shrink-0 text-muted-foreground" />
    </div>
  );
}

function ProjectSettings({ project }: { project: (typeof projects)[number] }) {
  const settings = [
    { label: "Project name", value: project.name },
    { label: "Visibility", value: "Private" },
    { label: "Members", value: `${project.counts.people} people` },
    { label: "Notifications", value: "Enabled" },
  ];

  return (
    <div className="divide-y divide-foreground/10 pt-1">
      {settings.map((setting) => (
        <div key={setting.label} className="flex items-center gap-4 py-4">
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium">{setting.label}</span>
            <span className="mt-1 block text-xs text-muted-foreground">{setting.value}</span>
          </span>
          <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
        </div>
      ))}
    </div>
  );
}

function ProjectContentList({ items, category }: { items: ContentItem[]; category: ContentCategory }) {
  return (
    <div className="divide-y divide-foreground/10">
      {items.map((item) => (
        <button key={item.title} type="button" className="group flex w-full items-center gap-3 py-4 text-left transition-colors">
          {category === "people" ? (
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-medium text-primary">{item.initials}</span>
          ) : (
            <span className="grid size-9 shrink-0 place-items-center text-muted-foreground">
              {category === "files" ? <FileText className="size-[18px]" /> : <MessageSquare className="size-[18px]" />}
            </span>
          )}
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-foreground group-hover:text-primary">{item.title}</span>
            <span className="mt-1 block truncate text-xs text-muted-foreground">{item.detail}</span>
          </span>
          {category === "chats" ? <Clock3 className="size-4 shrink-0 text-muted-foreground" /> : <ArrowUpRight className="size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />}
        </button>
      ))}
    </div>
  );
}
