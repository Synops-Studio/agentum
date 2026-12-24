"use client";

import { useWorkspaceRouter } from "@/lib/workspace-router";

import { assetPath } from "@/lib/asset-path";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Menu, Plus, X } from "lucide-react";
import { sampleContent } from "@/components/workspace/project-detail-workspace";
import { ChatSimulation } from "@/app/chatsimulation/chat-simulation";
import { NewChatIcon } from "@/components/workspace/workspace-icons";
import { type Project, sampleProjects } from "@/components/workspace/projects-workspace";

const agents = [{ name: "Sara", role: "Customer reply agent" }, { name: "Reza", role: "Lead qualifier" }, { name: "Parisa", role: "Project manager" }, { name: "Kian", role: "Meeting notes agent" }];

const recentChats = ["Workspace design review", "Course catalog planning", "Customer response guidelines", "Launch announcement"];

export function HomeSidebar({ projects, overrides, unreadChats, onReadChat, unreadAgents, onReadAgent, onProject, onProjects }: { unreadAgents: string[]; onReadAgent: (name: string) => void; unreadChats: Record<string, string[]>; onReadChat: (projectId: string, title: string) => void; projects: Project[]; overrides: Record<string, Project>; onProject: (project: Project) => void; onProjects: () => void }) {
  const [open, setOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(true);
  const [expandedProjects, setExpandedProjects] = useState<string[]>([]);
  const [chatsOpen, setChatsOpen] = useState(true);
  const [agentsOpen, setAgentsOpen] = useState(true);
  const [expandedAgents, setExpandedAgents] = useState<string[]>([]);
  const pathname = usePathname();
  const router = useWorkspaceRouter();
  const parts = pathname.split("/").filter(Boolean);
  const agent = parts[0] === "home" && parts[1] === "agents" ? agents.find((item) => item.name.toLowerCase() === parts[2]?.toLowerCase()) : null;
  const chat = parts[0] === "home" && parts[1] === "chats" && parts[2] ? decodeURIComponent(parts[2]) : null;

  return (
    <div className="flex min-h-dvh w-full">
      <button type="button" aria-label="Open home sidebar" onClick={() => setOpen(true)} className="absolute left-4 top-4 grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted md:hidden"><Menu className="size-5" /></button>
      {open && <button aria-label="Close home sidebar" className="fixed inset-0 z-30 bg-black/30 md:hidden" onClick={() => setOpen(false)} />}
      <aside aria-label="Home sidebar" className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col overflow-hidden border-r border-border/40 bg-[var(--workspace-canvas)] px-3 py-4 transition-transform md:sticky md:top-0 md:h-dvh md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-5 flex h-9 shrink-0 items-center justify-between px-2"><span className="flex items-center gap-2 text-base font-semibold"><span aria-hidden="true" className="size-8 bg-foreground" style={{ maskImage: `url("${assetPath("/branding/agentum.svg")}")`, maskSize: "contain", maskPosition: "center", maskRepeat: "no-repeat" }} />Agentum</span><button type="button" aria-label="Close home sidebar" onClick={() => setOpen(false)} className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted md:hidden"><X className="size-4" /></button></div>
        <button type="button" onClick={() => { router.push("/"); setOpen(false); }} className="flex h-10 shrink-0 items-center gap-3 rounded-lg px-2 text-left text-sm font-medium hover:bg-muted"><NewChatIcon className="size-4" />New chat</button>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="mt-6">
          <div className="flex items-center justify-between px-2"><button type="button" aria-expanded={projectsOpen} onClick={() => setProjectsOpen(!projectsOpen)} className="flex items-center gap-1 text-sm font-medium text-muted-foreground">{projectsOpen ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}Projects</button><button type="button" aria-label="Go to projects" onClick={onProjects} className="grid size-7 place-items-center rounded-lg text-muted-foreground hover:bg-muted"><Plus className="size-4" /></button></div>
          <div className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${projectsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`} inert={!projectsOpen}><div className="min-h-0 overflow-hidden"><ul className="mt-1">{[...projects, ...sampleProjects].map(project => overrides[project.id] ?? project).filter(project => project.scope !== "Archived").map(project => {
            const expanded = expandedProjects.includes(project.id);
            const conversations = sampleContent[project.id]?.chats ?? [];
            return <li key={project.id}>
              <button type="button" aria-expanded={expanded} onClick={() => setExpandedProjects((current) => expanded ? current.filter((id) => id !== project.id) : [...current, project.id])} className="flex h-9 w-full items-center gap-3 rounded-lg px-2 text-left text-sm hover:bg-muted">
                {project.Icon ? <project.Icon className="size-4 shrink-0" style={{color: project.color}} /> : <span className="size-4 shrink-0 rounded bg-muted" />}
                <span className="min-w-0 flex-1 truncate">{project.name}</span>
                {(unreadChats[project.id]?.length ?? 0) > 0 && <span role="status" aria-label="Unread activity" className="size-2 shrink-0 rounded-full bg-primary" />}
                {expanded ? <ChevronDown aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" /> : <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />}
              </button>
              <div className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`} inert={!expanded}>
              <div className="min-h-0 overflow-hidden">
              <div className="ml-5 border-l border-border/50 pl-2">
                {conversations.map((title) => <button key={title} type="button" onClick={() => { router.push(`/home/chats/${encodeURIComponent(title)}`); onReadChat(project.id, title); setOpen(false); }} className="flex h-9 w-full items-center gap-2 rounded-lg px-2 text-left text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><span className="min-w-0 flex-1 truncate">{title}</span>{unreadChats[project.id]?.includes(title) && <span role="status" aria-label="Unread" className="size-2 shrink-0 rounded-full bg-primary" />}</button>)}
                {conversations.length === 0 && <p className="px-2 py-2 text-xs text-muted-foreground">No chats yet</p>}
                <button type="button" onClick={() => { onProject(project); setOpen(false); }} className="h-9 w-full rounded-lg px-2 text-left text-sm text-muted-foreground/60 hover:bg-muted hover:text-foreground">Show more</button>
              </div>
              </div>
              </div>
            </li>;
          })}</ul></div></div>
        </div>
        <div className="mt-6">
          <button type="button" aria-expanded={agentsOpen} onClick={() => setAgentsOpen(!agentsOpen)} className="flex items-center gap-1 px-2 text-sm font-medium text-muted-foreground">{agentsOpen ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}Agents</button>
          <div className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${agentsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`} inert={!agentsOpen}><div className="min-h-0 overflow-hidden"><ul className="mt-2">{agents.map((item) => {
            const expanded = expandedAgents.includes(item.name);
            const conversations: Record<string, string[]> = {
              Sara: ["Customer reply draft", "Support follow-up"],
              Reza: ["Qualify new leads", "Sales enquiries"],
              Parisa: ["Project planning", "Weekly priorities"],
              Kian: ["Meeting summary", "Action items"],
            };
            return <li key={item.name}>
              <button type="button" aria-expanded={expanded} onClick={() => setExpandedAgents((current) => expanded ? current.filter((name) => name !== item.name) : [...current, item.name])} className="flex h-9 w-full items-center gap-3 rounded-lg px-2 text-left text-sm hover:bg-muted">
                <img src={assetPath(`/catalog-assets/agent-avatars/${item.name.toLowerCase()}-96.webp`)} alt="" className="size-5 shrink-0 rounded-full object-cover" />
                <span className="min-w-0 flex-1 truncate">{item.name}</span>
                {unreadAgents.includes(item.name) && <span role="status" aria-label="Unread" className="size-2 shrink-0 rounded-full bg-primary" />}
                {expanded ? <ChevronDown aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" /> : <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />}
              </button>
              <div className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`} inert={!expanded}>
                <div className="min-h-0 overflow-hidden"><div className="ml-5 border-l border-border/50 pl-2">
                  {conversations[item.name].map((title) => <button key={title} type="button" onClick={() => { router.push(`/home/agents/${item.name.toLowerCase()}`); setOpen(false); onReadAgent(item.name); }} className="flex h-9 w-full items-center gap-2 rounded-lg px-2 text-left text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><span className="min-w-0 flex-1 truncate">{title}</span></button>)}
                  <button type="button" onClick={() => { router.push(`/home/agents/${item.name.toLowerCase()}`); setOpen(false); onReadAgent(item.name); }} className="h-9 w-full rounded-lg px-2 text-left text-sm text-muted-foreground/60 hover:bg-muted hover:text-foreground">Show more</button>
                </div></div>
              </div>
            </li>;
          })}</ul></div></div>
        </div>
        <div className="mt-6">
          <button type="button" aria-expanded={chatsOpen} onClick={() => setChatsOpen(!chatsOpen)} className="flex items-center gap-1 px-2 text-sm font-medium text-muted-foreground">{chatsOpen ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}Recent chats</button>
          <div className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${chatsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`} inert={!chatsOpen}><div className="min-h-0 overflow-hidden"><ul className="mt-2">{recentChats.map(title => <li key={title}><button type="button" onClick={() => { router.push(`/home/chats/${encodeURIComponent(title)}`); setOpen(false); const projectId = Object.keys(unreadChats).find((id) => unreadChats[id].includes(title)); if (projectId) onReadChat(projectId, title); }} className="flex h-9 w-full items-center gap-2 rounded-lg px-3 text-left text-sm hover:bg-muted"><span className="min-w-0 flex-1 truncate">{title}</span>{Object.values(unreadChats).some((items) => items.includes(title)) && <span role="status" aria-label="Unread" className="size-2 shrink-0 rounded-full bg-primary" />}</button></li>)}</ul></div></div>
        </div>
        </div>
      </aside>
      <main className="min-w-0 flex-1">{agent && <ChatSimulation key={agent.name} agentName={agent.name} embedded onBack={() => router.push("/")} />}{chat && <div className="mx-auto max-w-3xl px-6 pt-16"><h1 className="text-lg font-semibold">{chat}</h1></div>}</main>
    </div>
  );
}
