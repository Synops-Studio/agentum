"use client";

import { useWorkspaceRouter } from "@/lib/workspace-router";

import { useState } from "react";
import { useWorkspaceNavigation } from "@/components/workspace/workspace-shell";
import { CustomizationWorkspace } from "@/components/workspace/customization-workspace";
import { ImageStudioWorkspace, type UserTemplate } from "@/components/workspace/image-studio-workspace";
import { LibraryWorkspace } from "@/components/workspace/library-workspace";
import type { ProjectTask, TaskColumn } from "@/components/workspace/project-detail-workspace";
import { HomeSidebar } from "@/components/workspace/home-sidebar";
import { ProjectsWorkspace, type Project } from "@/components/workspace/projects-workspace";

export function WorkspaceContent() {
  const { activeSection, selectSection } = useWorkspaceNavigation();
  const router = useWorkspaceRouter();
  const [unreadAgents, setUnreadAgents] = useState<string[]>(["Sara"]);
  const [unreadChats, setUnreadChats] = useState<Record<string, string[]>>({
    agentum: ["Workspace design review"],
  });
  const markRead = (projectId: string, title: string) => setUnreadChats((current) => ({ ...current, [projectId]: (current[projectId] ?? []).filter((item) => item !== title) }));
  const [initialProject, setInitialProject] = useState<Project | null>(null);
  const [googleDriveConnected, setGoogleDriveConnected] = useState(false);

  const [projectColumns, setProjectColumns] = useState<Record<string, TaskColumn[]>>({});
  const [projectTasks, setProjectTasks] = useState<Record<string, ProjectTask[]>>({});
  const [projectOverrides, setProjectOverrides] = useState<Record<string, Project>>({});
  const [createdProjects, setCreatedProjects] = useState<Project[]>([]);
  const [userTemplates, setUserTemplates] = useState<UserTemplate[]>([]);

  if (activeSection.value === "projects") {
    return <ProjectsWorkspace projectColumns={projectColumns} onProjectColumnsChange={(projectId, columns) => setProjectColumns((current) => ({ ...current, [projectId]: columns }))} projectTasks={projectTasks} onProjectTasksChange={(projectId, tasks) => setProjectTasks((current) => ({ ...current, [projectId]: tasks }))} unreadChats={unreadChats} onReadChat={markRead} initialProject={initialProject} overrides={projectOverrides} onUpdate={(project) => setProjectOverrides((current) => ({ ...current, [project.id]: project }))} created={createdProjects} onCreate={(project) => setCreatedProjects((current) => [project, ...current])} />;
  }

  if (activeSection.value === "home") {
    return <HomeSidebar unreadAgents={unreadAgents} onReadAgent={(name) => setUnreadAgents((current) => current.filter((item) => item !== name))} unreadChats={unreadChats} onReadChat={markRead} overrides={projectOverrides} projects={createdProjects} onProjects={() => { setInitialProject(null); selectSection("projects"); }} onProject={(project) => { setInitialProject(projectOverrides[project.id] ?? project); router.push(`/projects/${encodeURIComponent(project.id)}`); }} />;
  }

  if (activeSection.value === "customization") {
    return <CustomizationWorkspace />;
  }

  if (activeSection.value === "library") {
    return <LibraryWorkspace googleDriveConnected={googleDriveConnected} onConnectGoogleDrive={() => setGoogleDriveConnected(true)} />;
  }

  return <ImageStudioWorkspace personal={userTemplates} onAdd={(template) => setUserTemplates((current) => [template, ...current])} />;
}
