"use client";

import { useWorkspaceRouter } from "@/lib/workspace-router";

import { assetPath } from "@/lib/asset-path";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { usePathname } from "next/navigation";
import {
  Archive,
  BookOpen,
  Building2,
  ChevronRight,
  ClipboardCheck,
  CodeXml,
  Compass,
  ContactRound,
  CopyCheck,
  Download,
  FileText,
  Files,
  GraduationCap,
  Headset,
  Layers,
  ListChecks,
  ListCollapse,
  Megaphone,
  MessageCircleQuestion,
  Mic,
  Newspaper,
  Palette,
  PencilLine,
  Plug,
  Presentation,
  Receipt,
  RefreshCw,
  Rocket,
  Search,
  Sparkles,
  Star,
  UserRoundCheck,
  Users,
  Wrench,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { CustomizationAddAction } from "@/components/workspace/customization-add-action";
import { CustomizationCatalogGroup, type CatalogEntry, type CatalogGroup, type CatalogMetric } from "@/components/workspace/customization-catalog-group";
import { SocialServiceIcon } from "@/components/workspace/social-service-icon";
import { AgentNavIcon, LibraryNavIcon } from "@/components/workspace/workspace-icons";

function AgentPreviewAvatar({ name }: { name: string }) {
  return <img src={assetPath(`/catalog-assets/agent-avatars/${name}-96.webp`)} alt="" loading="lazy" className="size-full object-cover" />;
}

type CustomizationTab = "agents" | "skills" | "knowledge" | "plugins";

type CustomizationSection = {
  value: CustomizationTab;
  label: string;
  itemLabel: string;
  descriptionLines: number;
  addLabel: string;
  newIcon: ReactNode;
  newMetrics?: CatalogMetric[];
  groups: CatalogGroup[];
};

function agentMetrics(users: number, rating: number | null): CatalogMetric[] {
  return [
    { Icon: Users, text: `${users.toLocaleString("en-US")} ${users === 1 ? "user" : "users"}` },
    {
      Icon: Star,
      text: rating === null ? "No rating yet" : `${rating.toFixed(1)} / 5`,
      accessiblePrefix: rating === null ? undefined : "Rating",
      iconClassName: rating === null ? undefined : "fill-current text-amber-500",
    },
  ];
}

function skillMetrics(installs: number, files: number, version?: string): CatalogMetric[] {
  return [
    { Icon: Download, text: `${installs.toLocaleString("en-US")} ${installs === 1 ? "install" : "installs"}` },
    { Icon: FileText, text: `${files} ${files === 1 ? "file" : "files"}` },
    ...(version ? [{ text: version, accessiblePrefix: "Version" }] : []),
  ];
}

function knowledgeMetrics(sources: number): CatalogMetric[] {
  return [
    { Icon: FileText, text: `${sources} ${sources === 1 ? "source" : "sources"}` },
    { Icon: Users, text: "Workspace" },
  ];
}

const sections: CustomizationSection[] = [
  {
    value: "plugins",
    label: "Plugins",
    itemLabel: "Plugin",
    descriptionLines: 1,
    addLabel: "Add plugin",
    newIcon: <Plug />,
    groups: [
      {
        label: "Platform tools",
        entries: [
          { name: "Files and documents", description: "Create downloadable PDF, Markdown, and Office files.", logo: "platform-tool-icons/documents.svg", status: "Enabled" },
          { name: "Pages", description: "Create and edit pages from a conversation.", logo: "platform-tool-icons/pages.svg", status: "Enabled" },
          { name: "Sites", description: "Create sites and manage their content.", logo: "platform-tool-icons/sites.svg", status: "Enabled" },
          { name: "Artifacts", description: "Create and revise interactive previews and code.", logo: "platform-tool-icons/artifacts.svg", status: "Enabled" },
          { name: "Charts", description: "Draw charts from available data.", logo: "platform-tool-icons/charts.svg", status: "Enabled" },
          { name: "Code execution", description: "Analyze files and compute results with Python.", logo: "platform-tool-icons/python.svg", status: "Enabled" },
          { name: "Maps", description: "Search for places and find directions.", logo: "platform-tool-icons/maps.svg", status: "Enabled" },
          { name: "Images", description: "Generate images from your instructions.", logo: "platform-tool-icons/images.svg", status: "Enabled" },
          { name: "Web", description: "Search and read information on the web.", logo: "platform-tool-icons/web.svg", status: "Enabled" },
          { name: "Files", description: "Read, write, and search workspace files.", logo: "platform-tool-icons/files.svg", status: "Enabled" },
          { name: "Knowledge", description: "Search the knowledge bases available in the conversation.", logo: "platform-tool-icons/knowledge.svg", status: "Enabled" },
        ],
      },
      {
        label: "Developer tools",
        entries: [
          { name: "GitHub", description: "Find repositories, issues, and pull requests.", logo: "plugin-logos/github.png" },
          { name: "Linear", description: "Look up issues and track project progress.", logo: "plugin-logos/linear.png" },
          { name: "Cloudflare", description: "Look up domains and inspect site configuration.", logo: "plugin-logos/cloudflare.png" },
          { name: "Sentry", description: "Find application errors and review issue details.", logo: "plugin-logos/sentry.png" },
          { name: "Firecrawl", description: "Extract structured content from web pages.", logo: "plugin-logos/firecrawl.png" },
        ],
      },
      {
        label: "Productivity",
        entries: [
          { name: "Notion", description: "Find pages and reference your team’s notes.", logo: "plugin-logos/notion.png" },
          { name: "Google Drive", description: "Find files and reference documents in a conversation.", logo: "plugin-logos/google-drive.png" },
          { name: "Figma", description: "Look up design files and reference components.", logo: "plugin-logos/figma.svg" },
          { name: "Google Docs", description: "Read and draft documents in your workspace.", logo: "plugin-logos/google-docs.png" },
          { name: "Google Sheets", description: "Read and update data in spreadsheets.", logo: "plugin-logos/google-sheets.png" },
          { name: "Google Slides", description: "Work with presentations in your workspace.", logo: "plugin-logos/google-slides.png" },
          { name: "Airtable", description: "Find and update records in shared bases.", logo: "plugin-logos/airtable.png" },
          { name: "Asana", description: "Find tasks and review project status.", logo: "plugin-logos/asana.png" },
        ],
      },
      {
        label: "Communication",
        entries: [
          { name: "Slack", description: "Find conversations and share updates with your team.", logo: "plugin-logos/slack.png" },
          { name: "Gmail", description: "Find email threads and draft replies.", logo: "plugin-logos/gmail.png" },
          { name: "Outlook", description: "Look up email and review your calendar.", logo: "plugin-logos/outlook.png" },
        ],
      },
      {
        label: "Social networks",
        entries: [
          { name: "Telegram", description: "Find messages and channels in your connected account.", icon: <SocialServiceIcon service="telegram" /> },
          { name: "Instagram", description: "Find posts and content in your connected account.", icon: <SocialServiceIcon service="instagram" /> },
          { name: "Bale", description: "Find conversations and channels in your connected account.", icon: <SocialServiceIcon service="bale" /> },
          { name: "Eitaa", description: "Find conversations and channels in your connected account.", icon: <SocialServiceIcon service="eitaa" /> },
          { name: "Rubika", description: "Find content and conversations in your connected account.", icon: <SocialServiceIcon service="rubika" /> },
        ],
      },
      {
        label: "Shopping",
        entries: [
          { name: "Digikala", description: "Find product listings and check availability.", logo: "plugin-logos/digikala.png" },
          { name: "Torob", description: "Compare product listings across stores.", logo: "plugin-logos/torob.png" },
          { name: "Basalam", description: "Browse products from local sellers.", logo: "plugin-logos/basalam.png" },
        ],
      },
      {
        label: "Travel & Maps",
        entries: [
          { name: "Neshan", description: "Find nearby places and look up routes.", logo: "plugin-logos/neshan.png" },
          { name: "Alibaba", description: "Find flights and accommodation options.", logo: "plugin-logos/alibaba.png" },
          { name: "Flytoday", description: "Look up flights and hotels for a trip.", logo: "plugin-logos/flytoday.png" },
        ],
      },
    ],
  },
  {
    value: "skills",
    label: "Skills",
    itemLabel: "Skill",
    descriptionLines: 2,
    addLabel: "Add skill",
    newIcon: <Sparkles />,
    newMetrics: skillMetrics(0, 0),
    groups: [
      {
        label: "Productivity",
        entries: [
          { name: "Meeting actions", description: "Extract decisions, actions, owners, and deadlines from notes.", icon: <Users />, iconColor: "#0d9488", metrics: skillMetrics(286, 3, "v1.0.0") },
          { name: "Rewrite and refine", description: "Polish text for clarity, tone, and length.", icon: <PencilLine />, iconColor: "#db2777", metrics: skillMetrics(412, 3, "v1.0.0") },
          { name: "Executive summary", description: "Turn a long text into a short summary with next steps.", icon: <ListCollapse />, iconColor: "#2563eb", metrics: skillMetrics(238, 3, "v1.0.0") },
          { name: "Daily brief", description: "Gather priorities, schedules, and open items into a short brief.", icon: <Newspaper />, iconColor: "#0284c7", metrics: skillMetrics(192, 3, "v1.0.0") },
          { name: "Format updates for chat", description: "Prepare updates with right-to-left formatting for chat.", icon: <RefreshCw />, iconColor: "#0891b2", metrics: skillMetrics(164, 3, "v1.0.0") },
          { name: "Handoff to a human", description: "Identify when a person should take over and prepare a handoff summary.", icon: <UserRoundCheck />, iconColor: "#ea580c", metrics: skillMetrics(147, 3, "v1.0.0") },
          { name: "Duplicate finder", description: "Find repeated rows in a list and suggest how to merge them.", icon: <CopyCheck />, iconColor: "#64748b", metrics: skillMetrics(134, 3, "v1.0.0") },
          { name: "Brand voice", description: "Create a voice guide from examples and write in the same style.", icon: <Mic />, iconColor: "#db2777", metrics: skillMetrics(186, 3, "v1.0.0") },
          { name: "Social post creator", description: "Draft posts and caption variants for different platforms.", icon: <Megaphone />, iconColor: "#ea580c", metrics: skillMetrics(218, 3, "v1.0.0") },
        ],
      },
      {
        label: "Research",
        entries: [
          { name: "Research brief", description: "Gather sources and turn findings into a brief.", icon: <LibraryNavIcon />, iconColor: "#2563eb", metrics: skillMetrics(174, 3, "v1.0.0") },
          { name: "Source comparison", description: "Compare what sources agree on and flag contradictions.", icon: <LibraryNavIcon />, iconColor: "#2563eb", metrics: skillMetrics(154, 3, "v1.0.0") },
          { name: "Interview synthesis", description: "Group interview notes into themes and cite supporting quotes.", icon: <Mic />, iconColor: "#7c3aed", metrics: skillMetrics(126, 4, "v1.0.0") },
          { name: "Survey summary", description: "Summarize survey results and surface recurring feedback.", icon: <ListCollapse />, iconColor: "#0891b2", metrics: skillMetrics(113, 3, "v1.0.0") },
        ],
      },
      {
        label: "Writing & Content",
        entries: [
          { name: "Newsletter draft", description: "Structure a newsletter from updates and links.", icon: <Newspaper />, iconColor: "#0284c7", metrics: skillMetrics(209, 3, "v1.0.0") },
          { name: "Headline variants", description: "Write headline options tailored to the channel.", icon: <PencilLine />, iconColor: "#db2777", metrics: skillMetrics(184, 2, "v1.0.0") },
          { name: "Editorial checklist", description: "Review a draft for structure and consistency.", icon: <CopyCheck />, iconColor: "#64748b", metrics: skillMetrics(142, 4, "v1.0.0") },
        ],
      },
      {
        label: "Operations",
        entries: [
          { name: "Incident recap", description: "Build a timeline and extract follow-up actions from incident notes.", icon: <ListCollapse />, iconColor: "#ea580c", metrics: skillMetrics(171, 4, "v1.0.0") },
          { name: "Process checklist", description: "Turn a procedure into a checklist with clear owners.", icon: <CopyCheck />, iconColor: "#0d9488", metrics: skillMetrics(132, 3, "v1.0.0") },
          { name: "Weekly planning", description: "Summarize upcoming deadlines and assign priorities.", icon: <Users />, iconColor: "#2563eb", metrics: skillMetrics(148, 3, "v1.0.0") },
        ],
      },
    ],
  },
  {
    value: "knowledge",
    label: "Knowledge Bases",
    itemLabel: "Knowledge Base",
    descriptionLines: 2,
    addLabel: "New knowledge base",
    newIcon: <BookOpen />,
    newMetrics: knowledgeMetrics(0),
    groups: [
      {
        label: "Team knowledge",
        entries: [
          { name: "Product docs", description: "Feature guides, release notes, and product decisions.", icon: <Files />, iconColor: "#2563eb", metrics: knowledgeMetrics(12) },
          { name: "Engineering handbook", description: "Development practices, architecture, and runbooks.", icon: <CodeXml />, iconColor: "#4f46e5", metrics: knowledgeMetrics(8) },
          { name: "Design system", description: "Design tokens, components, and usage guidelines.", icon: <Layers />, iconColor: "#9333ea", metrics: knowledgeMetrics(6) },
          { name: "Support playbook", description: "Response templates, escalation paths, and operating policies.", icon: <Headset />, iconColor: "#0f766e", metrics: knowledgeMetrics(14) },
          { name: "Release notes", description: "Changes, fixes, and feature announcements from recent releases.", icon: <Rocket />, iconColor: "#c2410c", metrics: knowledgeMetrics(10) },
          { name: "Onboarding guide", description: "Getting started guides and checklists for new team members.", icon: <GraduationCap />, iconColor: "#0369a1", metrics: knowledgeMetrics(5) },
          { name: "Operations runbooks", description: "Operating procedures and incident response checklists.", icon: <ClipboardCheck />, iconColor: "#047857", metrics: knowledgeMetrics(9) },
          { name: "Customer FAQ", description: "Common questions and approved customer-facing answers.", icon: <MessageCircleQuestion />, iconColor: "#7e22ce", metrics: knowledgeMetrics(11) },
          { name: "Project archive", description: "Reference notes and decisions from completed projects.", icon: <Archive />, iconColor: "#475569", metrics: knowledgeMetrics(18) },
        ],
      },
      {
        label: "Customer Support",
        entries: [
          { name: "Troubleshooting guides", description: "Step-by-step guides for common customer issues.", icon: <Wrench />, iconColor: "#b45309", metrics: knowledgeMetrics(24) },
          { name: "Billing and refunds", description: "Policies and examples for billing questions.", icon: <Receipt />, iconColor: "#15803d", metrics: knowledgeMetrics(9) },
          { name: "Customer onboarding", description: "Setup checklists and training for new customers.", icon: <Compass />, iconColor: "#0e7490", metrics: knowledgeMetrics(16) },
        ],
      },
      {
        label: "Marketing & Sales",
        entries: [
          { name: "Brand guidelines", description: "Voice, messaging, and visual identity references.", icon: <Palette />, iconColor: "#be185d", metrics: knowledgeMetrics(13) },
          { name: "Sales enablement", description: "Pitch decks, buyer personas, and objection handling.", icon: <Presentation />, iconColor: "#4338ca", metrics: knowledgeMetrics(21) },
          { name: "Campaign archive", description: "Past campaign briefs, creative, and performance reports.", icon: <Megaphone />, iconColor: "#c2410c", metrics: knowledgeMetrics(17) },
        ],
      },
      {
        label: "People & Operations",
        entries: [
          { name: "People handbook", description: "Team policies, benefits, and time-off procedures.", icon: <ContactRound />, iconColor: "#7c3aed", metrics: knowledgeMetrics(18) },
          { name: "Vendor directory", description: "Approved suppliers, contacts, and renewal dates.", icon: <Building2 />, iconColor: "#0369a1", metrics: knowledgeMetrics(11) },
          { name: "Workplace procedures", description: "Office guidelines and administrative workflows.", icon: <ListChecks />, iconColor: "#0f766e", metrics: knowledgeMetrics(10) },
        ],
      },
    ],
  },
  {
    value: "agents",
    label: "Agents",
    itemLabel: "Agent",
    descriptionLines: 2,
    addLabel: "Create agent",
    newIcon: <AgentNavIcon />,
    newMetrics: agentMetrics(0, null),
    groups: [
      {
        label: "Top picks",
        entries: [
          {
            name: "Sara",
            subtitle: "Customer reply agent",
            description: "Answers your customers in your voice and tells you when a person should step in.",
            icon: <AgentPreviewAvatar name="sara" />,
            metrics: agentMetrics(1248, 4.9),
          },
          {
            name: "Reza",
            subtitle: "Lead qualifier",
            description: "Sorts incoming enquiries by fit and urgency and suggests the next step for each.",
            icon: <AgentPreviewAvatar name="reza" />,
            metrics: agentMetrics(846, 4.7),
          },
          {
            name: "Parisa",
            subtitle: "Project manager",
            description: "Keeps tasks, owners, and deadlines in order and flags what might slip.",
            icon: <AgentPreviewAvatar name="parisa" />,
            metrics: agentMetrics(1092, 4.8),
          },
          {
            name: "Kian",
            subtitle: "Meeting notes agent",
            description: "Turns transcripts or rough notes into clear minutes, decisions, and action items.",
            icon: <AgentPreviewAvatar name="kian" />,
            metrics: agentMetrics(964, 4.8),
          },
          {
            name: "Maryam",
            subtitle: "Social post writer",
            description: "Turns an idea, product, or event into posts ready to publish.",
            icon: <AgentPreviewAvatar name="maryam" />,
            metrics: agentMetrics(728, 4.8),
          },
          {
            name: "Armin",
            subtitle: "Brand voice editor",
            description: "Uses your writing samples to keep new copy consistent with your brand voice.",
            icon: <AgentPreviewAvatar name="armin" />,
            metrics: agentMetrics(651, 4.7),
          },
          {
            name: "Nima",
            subtitle: "Daily brief agent",
            description: "Starts your day with a brief based on the information you share.",
            icon: <AgentPreviewAvatar name="nima" />,
            metrics: agentMetrics(905, 4.8),
          },
          {
            name: "Taraneh",
            subtitle: "Status report agent",
            description: "Turns notes into a weekly report about progress, risks, and next steps.",
            icon: <AgentPreviewAvatar name="taraneh" />,
            metrics: agentMetrics(574, 4.7),
          },
          {
            name: "Mr. Mahmoudi",
            subtitle: "Math teacher",
            description: "Explains school math with worked examples and builds practice questions.",
            icon: <AgentPreviewAvatar name="mahmoudi" />,
            metrics: agentMetrics(812, 4.9),
          },
        ],
      },
      {
        label: "Customer Support",
        entries: [
          { name: "Darya", description: "Triages incoming tickets and suggests the next action.", subtitle: "Support triage", icon: <AgentPreviewAvatar name="darya" />, metrics: agentMetrics(413, 4.7) },
          { name: "Navid", description: "Drafts follow-ups using account and conversation history.", subtitle: "Customer success", icon: <AgentPreviewAvatar name="navid" />, metrics: agentMetrics(387, 4.8) },
          { name: "Shirin", description: "Updates help articles and drafts answers to recurring questions.", subtitle: "Help center editor", icon: <AgentPreviewAvatar name="shirin" />, metrics: agentMetrics(291, 4.6) },
        ],
      },
      {
        label: "Research & Analysis",
        entries: [
          { name: "Kaveh", description: "Summarizes competitor updates and compares offerings.", subtitle: "Market researcher", icon: <AgentPreviewAvatar name="kaveh" />, metrics: agentMetrics(521, 4.8) },
          { name: "Negin", description: "Finds patterns in qualitative feedback and organizes themes.", subtitle: "Research analyst", icon: <AgentPreviewAvatar name="negin" />, metrics: agentMetrics(436, 4.9) },
          { name: "Pouya", description: "Checks reports for inconsistencies and explains trends.", subtitle: "Data analyst", icon: <AgentPreviewAvatar name="pouya" />, metrics: agentMetrics(349, 4.7) },
        ],
      },
      {
        label: "Writing & Content",
        entries: [
          { name: "Ladan", description: "Plans newsletter issues and drafts copy from project updates.", subtitle: "Newsletter editor", icon: <AgentPreviewAvatar name="ladan" />, metrics: agentMetrics(405, 4.8) },
          { name: "Omid", description: "Turns product briefs into landing page and campaign copy.", subtitle: "Copywriter", icon: <AgentPreviewAvatar name="omid" />, metrics: agentMetrics(378, 4.7) },
          { name: "Tina", description: "Builds content calendars and suggests topics for each channel.", subtitle: "Content planner", icon: <AgentPreviewAvatar name="tina" />, metrics: agentMetrics(327, 4.6) },
        ],
      },
    ],
  },
];

export const knowledgeCatalogEntries = sections.find((section) => section.value === "knowledge")!.groups.flatMap((group) => group.entries);

const addOrder: CustomizationTab[] = ["agents", "skills", "knowledge", "plugins"];
const addSections = [...sections].sort((a, b) => addOrder.indexOf(a.value) - addOrder.indexOf(b.value));

export function CustomizationWorkspace() {
  const pathname = usePathname();
  const router = useWorkspaceRouter();
  const pathParts = pathname.split("/");
  const activeTab = sections.some((section) => section.value === pathParts[2]) ? pathParts[2] : "plugins";
  const activeCategory = sections.find((section) => section.value === activeTab)?.groups.find((group) => group.label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "") === pathParts[3])?.label ?? null;
  function setActiveTab(value: string) { router.push(`/customization/${value}`); }
  function setActiveCategory(value: string | null) {
    const slug = value?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
    router.push(`/customization/${activeTab}${slug ? `/${slug}` : ""}`);
  }
  const [query, setQuery] = useState("");
  const [addedEntries, setAddedEntries] = useState<Record<string, CatalogEntry[]>>({});
  const tabsRef = useRef<HTMLDivElement>(null);
  const categoryBackRef = useRef<HTMLButtonElement>(null);
  const search = query.trim().toLowerCase();
  const activeSection = sections.find(({ value }) => value === activeTab) ?? sections[0];
  const searchLabel = `Search ${activeSection.label.toLowerCase()}`;

  useEffect(() => {
    if (activeCategory) categoryBackRef.current?.focus();
  }, [activeCategory]);

  return (
    <main className="mx-auto w-full max-w-[800px] px-3 pb-12 pt-5 md:px-8 md:pt-24 md:[@media(max-height:499px)]:pt-6">
      <Tabs.Root value={activeTab} onValueChange={(value) => {
        setActiveTab(String(value));
      }}>
        <div className="flex flex-col gap-3 md:gap-4">
          <PageHeader
            title={<h1 className="text-base font-semibold md:text-2xl md:tracking-tight">Customization</h1>}
            description={<p>Manage agents, plugins, skills, and knowledge bases.</p>}
            search={
              <InputGroup className="h-9 rounded-full border-border bg-popover/70">
                <InputGroupAddon className="ps-3">
                  <Search aria-hidden="true" />
                </InputGroupAddon>
                <InputGroupInput
                  type="search"
                  aria-label={searchLabel}
                  placeholder={searchLabel}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </InputGroup>
            }
            actions={
              <CustomizationAddAction
                options={addSections.map((section) => ({
                  value: section.value,
                  label: section.itemLabel,
                  formTitle: section.addLabel,
                  icon: section.newIcon,
                  onAdd: (details) => {
                    const entry: CatalogEntry = {
                      ...details,
                      id: crypto.randomUUID(),
                      icon: section.newIcon,
                      metrics: section.newMetrics,
                    };
                    setAddedEntries((current) => ({
                      ...current,
                      [section.value]: [entry, ...(current[section.value] ?? [])],
                    }));
                    setActiveTab(section.value);
                    setQuery("");
                  },
                }))}
              />
            }
          />
          <Tabs.List ref={tabsRef} activateOnFocus aria-label="Customization categories" className="flex min-w-0 gap-0.5 overflow-x-auto rounded-full border border-border bg-popover/70 p-1 [scrollbar-width:none] sm:gap-1 md:gap-2 md:rounded-none md:border-0 md:bg-transparent md:p-0">
            {sections.map(({ value, label }) => (
              <Tabs.Tab
                key={value}
                value={value}
                className="min-h-9 shrink-0 whitespace-nowrap rounded-full px-2 text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring data-active:bg-selected data-active:text-foreground sm:px-3 sm:text-sm md:min-h-8 md:px-4"
              >
                {label}
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </div>

        {sections.map(({ value, label: sectionLabel, groups, descriptionLines }) => {
          const category = value === activeTab ? activeCategory : null;
          const workspaceGroup = { label: "Workspace", entries: addedEntries[value] ?? [] };
          const matches = [workspaceGroup, ...groups]
            .filter(({ label }) => !category || label === category)
            .map(({ label, entries }) => ({
              label,
              entries: entries.filter(({ name, subtitle, description }) => `${label} ${name} ${subtitle ?? ""} ${description}`.toLowerCase().includes(search)),
            }))
            .filter(({ entries }) => entries.length > 0);

          return (
            <Tabs.Panel key={value} value={value} className="space-y-5 pt-5 focus-visible:outline-2 focus-visible:outline-ring md:pt-6">
              {category ? (
                <nav aria-label="Catalog category" className="flex min-w-0 items-center gap-2 text-sm">
                  <button
                    ref={categoryBackRef}
                    type="button"
                    className="shrink-0 rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                    onClick={() => {
                      setActiveCategory(null);
                      tabsRef.current?.querySelector<HTMLButtonElement>("[aria-selected='true']")?.focus();
                    }}
                  >
                    All {sectionLabel.toLowerCase()}
                  </button>
                  <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                  <h2 className="truncate font-semibold" aria-current="page">{category}</h2>
                </nav>
              ) : null}
              {matches.length > 0 ? (
                matches.map((group) => (
                  <CustomizationCatalogGroup
                    key={group.label}
                    group={group}
                    descriptionLines={descriptionLines}
                    preview={!search}
                    onOpen={category ? undefined : () => setActiveCategory(group.label)}
                  />
                ))
              ) : (
                <p role="status" className="py-10 text-center text-sm text-muted-foreground">
                  No results. Try a different search.
                </p>
              )}
            </Tabs.Panel>
          );
        })}
      </Tabs.Root>
    </main>
  );
}
