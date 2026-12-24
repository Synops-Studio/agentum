"use client";

import { useWorkspaceRouter } from "@/lib/workspace-router";

import {
  createContext,
  useContext, useEffect,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Menu, TabBar } from "glisse";
import { usePathname } from "next/navigation";
import { LogOut, Settings2, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import {
  HomeActiveRailIcon,
  HomeRailIcon,
  DocumentsActiveRailIcon,
  DocumentsRailIcon,
  PluginActiveRailIcon,
  PluginNavIcon,
  ProjectsActiveRailIcon,
  ProjectsNavIcon,
  StudioActiveRailIcon,
  StudioRailIcon,
} from "@/components/workspace/workspace-icons";

const accountName = "Mohsen";
const accountInitial = Array.from(accountName.trim())[0]?.toLocaleUpperCase() ?? "M";

const navigationItems = [
  { value: "home", label: "Home", Icon: HomeRailIcon },
  { value: "projects", label: "Projects", Icon: ProjectsNavIcon },
  { value: "studio", label: "Image Studio", tabLabel: "Studio", Icon: StudioRailIcon },
  { value: "library", label: "Library", Icon: DocumentsRailIcon },
  { value: "customization", label: "Customization", tabLabel: "Customize", Icon: PluginNavIcon },
] as const;

type NavigationItem = (typeof navigationItems)[number];

type WorkspaceNavigation = {
  activeSection: NavigationItem;
  selectSection: (value: string) => void;
};

const WorkspaceNavigationContext = createContext<WorkspaceNavigation | null>(null);

export function useWorkspaceNavigation() {
  const context = useContext(WorkspaceNavigationContext);
  if (!context) {
    throw new Error("useWorkspaceNavigation must be used inside WorkspaceShell.");
  }
  return context;
}

export function WorkspaceShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    const path = sessionStorage.getItem("agentum-pages-path");
    if (path && path.startsWith("/agentum/")) {
      sessionStorage.removeItem("agentum-pages-path");
      const timer = window.setTimeout(() => window.history.replaceState(null, "", path), 0);
      return () => window.clearTimeout(timer);
    }
  }, []);
  const pathname = usePathname();
  const router = useWorkspaceRouter();
  const firstSegment = pathname.split("/")[1];
  const activeValue = firstSegment === "projects" || firstSegment === "studio" || firstSegment === "library" || firstSegment === "customization" ? firstSegment : "home";
  const setActiveValue = (value: string) => {
    const destination = value === "home" ? "/" : `/${value}`;
    if (pathname !== destination) router.push(destination);
  };
  const activeSection = navigationItems.find((item) => item.value === activeValue) ?? navigationItems[0];
  const navigationContext = { activeSection, selectSection: setActiveValue };

  const tabItems = navigationItems.map(({ value, label, Icon, ...item }) => ({
    value,
    label: "tabLabel" in item ? item.tabLabel : label,
    icon: <Icon />,
  }));

  return (
    <WorkspaceNavigationContext.Provider value={navigationContext}>
      <TooltipProvider>
        <SidebarProvider
          className="min-h-dvh bg-[var(--workspace-rail)] [--workspace-canvas:oklch(0.985_0_0)] [--workspace-rail:oklch(1_0_0)] dark:[--workspace-canvas:oklch(0.164_0_0)] dark:[--workspace-rail:oklch(0_0_0)]"
          style={{
            ...(activeSection.value === "home" ? { "--workspace-canvas": "var(--surface-canvas)" } : {}),
            "--sidebar-width": "3.5rem",
            "--sidebar": "var(--workspace-rail)",
            "--sidebar-foreground": "var(--foreground)",
            "--sidebar-accent": "var(--selected)",
            "--sidebar-accent-foreground": "var(--foreground)",
            "--sidebar-border": "transparent",
            backgroundColor: "var(--workspace-rail)",
          } as CSSProperties}
        >
          <Sidebar
            collapsible="none"
            className="sticky top-0 z-30 hidden h-dvh shrink-0 border-0 bg-sidebar px-1.5 pt-3 text-sidebar-foreground md:flex"
          >
            <SidebarContent className="items-center overflow-y-auto">
              <SidebarGroup className="w-full p-0">
                <SidebarGroupContent>
                  <SidebarMenu className="items-center gap-1.5">
                    {navigationItems.map(({ value, label, Icon }) => {
                      const isActive = activeValue === value;
                      const ActiveIcon = {
                        home: HomeActiveRailIcon,
                        customization: PluginActiveRailIcon,
                        library: DocumentsActiveRailIcon,
                        studio: StudioActiveRailIcon,
                        projects: ProjectsActiveRailIcon,
                      }[value];

                      return (
                        <SidebarMenuItem key={value} className="w-full">
                          <SidebarMenuButton
                            isActive={isActive}
                            onClick={() => setActiveValue(value)}
                            aria-label={label}
                            aria-current={isActive ? "page" : undefined}
                            tooltip={{ children: label, hidden: false }}
                            className="mx-auto size-10 justify-center rounded-md px-0 py-0 text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground"
                          >
                            <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center [&>svg]:!size-5">
                              {isActive ? <ActiveIcon /> : <Icon />}
                            </span>
                            <span className="sr-only">{label}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="items-center p-0 pb-3">
              <div className="flex w-full justify-center">
                <Menu
                  aria-label="Account"
                  icon={<span aria-hidden="true" className="workspace-account-avatar">{accountInitial}</span>}
                  align="start"
                  className="workspace-account-menu"
                  items={[
                    { label: "Profile", icon: <UserRound aria-hidden="true" /> },
                    { label: "Settings", icon: <Settings2 aria-hidden="true" /> },
                    "separator",
                    { label: "Sign out", icon: <LogOut aria-hidden="true" />, destructive: true },
                  ]}
                />
              </div>
            </SidebarFooter>
          </Sidebar>

          <SidebarInset
            className={cn("min-h-dvh md:rounded-tl-2xl md:rounded-bl-2xl md:border-y md:border-l md:border-foreground/5", activeSection.value !== "customization" && activeSection.value !== "home" && "overflow-hidden")}
            style={{ backgroundColor: "var(--workspace-canvas)" }}
          >
            <div className={cn("min-h-dvh", activeSection.value !== "studio" && "pb-24 md:pb-0")}>{children}</div>
          </SidebarInset>

          <nav
            aria-label="Primary navigation"
            className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
          >
            <TabBar
              aria-label="Primary navigation"
              className="max-w-full"
              style={{ "--lg-tab-width": `calc((100vw - 32px) / ${navigationItems.length})` } as CSSProperties}
              items={tabItems}
              value={activeValue}
              onValueChange={setActiveValue}
            />
          </nav>
        </SidebarProvider>
      </TooltipProvider>
    </WorkspaceNavigationContext.Provider>
  );
}
