import type { ReactNode } from "react";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { WorkspaceContent } from "@/components/workspace/workspace-content";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return <WorkspaceShell><WorkspaceContent />{children}</WorkspaceShell>;
}
