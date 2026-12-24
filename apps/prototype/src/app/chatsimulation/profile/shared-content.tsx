"use client";

import { useState } from "react";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  BrainIcon,
  BotIcon,
  FileTextIcon,
  LinkIcon,
  MicIcon,
  PlayIcon,
  UserRoundIcon,
} from "lucide-react";
import { ProfileTabs } from "./profile-tabs";

type SharedTab =
  | "media"
  | "files"
  | "links"
  | "voices"
  | "activities"
  | "knowledge-base"
  | "memory";

const tabs: { value: SharedTab; label: string }[] = [
  { value: "media", label: "Media" },
  { value: "files", label: "Files" },
  { value: "links", label: "Links" },
  { value: "voices", label: "Voices" },
  { value: "activities", label: "Activities" },
  { value: "knowledge-base", label: "Knowledge Base" },
  { value: "memory", label: "Memory" },
];

const mediaGroups = [
  {
    date: "Today",
    items: [
      {
        type: "image",
        alt: "Mountain landscape shared in the conversation",
        src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "video",
        alt: "Coastline video shared in the conversation",
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "image",
        alt: "Forest trail shared in the conversation",
        src: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=480&q=80",
      },
    ],
  },
  {
    date: "November 29, 2026",
    items: [
      {
        type: "image",
        alt: "A quiet lake shared in the conversation",
        src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "image",
        alt: "Sunset over a field shared in the conversation",
        src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "video",
        alt: "Ocean waves video shared in the conversation",
        src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=480&q=80",
      },
    ],
  },
  {
    date: "November 21, 2026",
    items: [
      {
        type: "image",
        alt: "Mountain peaks shared in the conversation",
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "image",
        alt: "Green hillside shared in the conversation",
        src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "video",
        alt: "A walk through a forest shared in the conversation",
        src: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "image",
        alt: "A lake surrounded by mountains shared in the conversation",
        src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "image",
        alt: "Sunlight through trees shared in the conversation",
        src: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "image",
        alt: "A green valley shared in the conversation",
        src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=480&q=80",
      },
    ],
  },
  {
    date: "November 12, 2026",
    items: [
      {
        type: "image",
        alt: "A flower garden shared in the conversation",
        src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "video",
        alt: "A field at sunset shared in the conversation",
        src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "image",
        alt: "A wild landscape shared in the conversation",
        src: "https://images.unsplash.com/photo-1439853949127-fa647821eba0?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "image",
        alt: "A tropical plant shared in the conversation",
        src: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "image",
        alt: "A mountain lake shared in the conversation",
        src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=480&q=80",
      },
      {
        type: "image",
        alt: "A deer in a wooded landscape shared in the conversation",
        src: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=480&q=80",
      },
    ],
  },
];

const files = [
  { name: "Project brief.pdf", detail: "PDF · 2.4 MB", date: "Today" },
  { name: "Research notes.md", detail: "Markdown · 18 KB", date: "Yesterday" },
  { name: "Design references.zip", detail: "ZIP archive · 8.1 MB", date: "Nov 28" },
  { name: "Meeting summary.docx", detail: "Word document · 640 KB", date: "Nov 24" },
];

const links = [
  {
    title: "Bubble component",
    url: "https://ui.shadcn.com/docs/components/base/bubble",
    detail: "ui.shadcn.com · Today · 10:34 AM",
  },
  {
    title: "CSS backdrop-filter",
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter",
    detail: "developer.mozilla.org · Yesterday · 4:18 PM",
  },
  {
    title: "React documentation",
    url: "https://react.dev/learn",
    detail: "react.dev · Nov 28 · 2:32 PM",
  },
];

const voices = [
  { from: "You", duration: "0:34", date: "Today · 10:42 AM" },
  { from: "Agentum", duration: "1:12", date: "Yesterday · 4:18 PM" },
  { from: "You", duration: "0:19", date: "Nov 27 · 9:05 AM" },
];

const activities = [
  { from: "You", action: "shared 2 photos", date: "Today · 10:40 AM", kind: "user" },
  { from: "Agentum", action: "shared Project brief.pdf", date: "Today · 10:16 AM", kind: "agent" },
  { from: "You", action: "sent a voice message", date: "Yesterday · 4:18 PM", kind: "user" },
  { from: "Agentum", action: "shared 3 design references", date: "Nov 28 · 2:32 PM", kind: "agent" },
];

const knowledgeBaseItems = [
  { name: "Product handbook", detail: "Documentation · Updated today" },
  { name: "API reference", detail: "Reference · Updated Nov 29" },
  { name: "Conversation design patterns", detail: "Guide · Updated Nov 24" },
];

const memoryItems = [
  { name: "Response preferences", detail: "Prefers concise, direct answers · Saved Nov 30" },
  { name: "Current project", detail: "Agentum chat experience · Updated today" },
  { name: "Recent context", detail: "Profile and shared content · Updated Nov 28" },
];

const waveform = [
  10, 17, 12, 24, 15, 29, 19, 12, 22, 31, 16, 25, 13, 20, 32, 18, 11, 24, 15,
  28, 17, 22, 12, 30, 18, 25, 14, 21, 11, 27, 16, 23, 12, 19, 30, 15, 25, 10,
  18, 28, 14, 22, 11, 26, 17, 20, 13, 29, 16, 23, 12, 19, 27, 14, 22, 10,
];

export function SharedContent() {
  const [activeTab, setActiveTab] = useState<SharedTab>("media");

  return (
    <section
      aria-label="Shared items"
      className="mt-4 flex min-h-dvh w-full flex-col pb-12"
    >
      <div className="sticky top-14 z-40 w-full min-w-0 py-0">
        <div
          className="w-full min-w-0 overflow-x-auto overflow-y-clip overscroll-x-contain py-2"
          style={{ touchAction: "pan-x pan-y" }}
        >
          <ProfileTabs
            items={tabs}
            value={activeTab}
            onValueChange={(value) => setActiveTab(value as SharedTab)}
          />
        </div>
      </div>

      <div
        id={`shared-content-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`shared-content-tab-${activeTab}`}
        aria-label={`${tabs.find((tab) => tab.value === activeTab)?.label} shared content`}
        className="flex-1 pt-5"
      >
        {activeTab === "media" && (
          <div className="space-y-6">
            {mediaGroups.map((group) => (
              <section key={group.date} aria-label={`Media shared ${group.date}`}>
                <h3 className="mb-3 text-xs font-medium text-muted-foreground">
                  {group.date}
                </h3>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
                  {group.items.map((item) => (
                    <div
                      key={item.src}
                      aria-label={item.alt}
                      className="group relative aspect-square overflow-hidden rounded-xl bg-muted"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {item.type === "video" && (
                        <span className="absolute inset-0 grid place-items-center bg-black/15 text-white">
                          <span className="grid size-9 place-items-center rounded-full bg-black/45 backdrop-blur-sm">
                            <PlayIcon aria-hidden="true" className="size-4 fill-current" />
                          </span>
                          <span className="absolute bottom-2 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px]">
                            Video
                          </span>
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {activeTab === "files" && (
          <ul className="divide-y divide-border/70">
            {files.map((file) => (
              <li key={file.name} className="flex items-center gap-3 py-3 first:pt-0">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                  <FileTextIcon aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{file.name}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {file.detail}
                  </span>
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">{file.date}</span>
                <ArrowUpRightIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              </li>
            ))}
          </ul>
        )}

        {activeTab === "links" && (
          <ul className="divide-y divide-border/70">
            {links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 py-3 first:pt-0"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                    <LinkIcon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{link.title}</span>
                    <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                      {link.detail}
                    </span>
                  </span>
                  <ArrowUpRightIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                </a>
              </li>
            ))}
          </ul>
        )}

        {activeTab === "voices" && (
          <ul className="space-y-3">
            {voices.map((voice) => (
              <li key={`${voice.from}-${voice.date}`} className="flex items-center gap-3 rounded-2xl bg-secondary/60 p-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-background text-muted-foreground">
                  <MicIcon aria-hidden="true" className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-xs font-medium">
                    {voice.from}
                    <span className="font-normal text-muted-foreground">{voice.date}</span>
                  </span>
                  <span className="mt-2 flex h-8 items-center gap-1 overflow-hidden" aria-hidden="true">
                    {waveform.map((height, index) => (
                      <span
                        key={index}
                        className="w-1 shrink-0 rounded-full bg-primary/60"
                        style={{ height }}
                      />
                    ))}
                  </span>
                </span>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {voice.duration}
                </span>
              </li>
            ))}
          </ul>
        )}

        {activeTab === "activities" && (
          <ol className="space-y-1">
            {activities.map((activity, index) => {
              const isUser = activity.kind === "user";
              const ActorIcon = isUser ? UserRoundIcon : BotIcon;

              return (
                <li key={`${activity.from}-${activity.date}`} className="relative flex gap-3 py-3">
                  {index < activities.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[17px] top-12 h-5 w-px bg-border" />
                  )}
                  <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground">
                    <ActorIcon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1 pt-0.5">
                    <span className="block text-sm">
                      <span className="font-medium">{activity.from}</span> {activity.action}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {activity.date}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        )}

        {activeTab === "knowledge-base" && (
          <ul className="divide-y divide-border/70">
            {knowledgeBaseItems.map((item) => (
              <li key={item.name} className="flex items-center gap-3 py-3 first:pt-0">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                  <BookOpenIcon aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{item.name}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {item.detail}
                  </span>
                </span>
                <ArrowUpRightIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              </li>
            ))}
          </ul>
        )}

        {activeTab === "memory" && (
          <ul className="divide-y divide-border/70">
            {memoryItems.map((item) => (
              <li key={item.name} className="flex items-center gap-3 py-3 first:pt-0">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                  <BrainIcon aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{item.name}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {item.detail}
                  </span>
                </span>
                <ArrowUpRightIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
