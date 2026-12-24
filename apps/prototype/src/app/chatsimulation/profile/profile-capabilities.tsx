import { assetPath } from "@/lib/asset-path";
import Image from "next/image";
import {
  BookOpen,
  Code2,
  FileText,
  LayoutGrid,
  MessagesSquare,
  PencilLine,
  Search,
  type LucideIcon,
} from "lucide-react";
import { siGithub, siLinear, type SimpleIcon } from "simple-icons";

import { Badge } from "@/components/ui/badge";

type CapabilityIcon =
  | { type: "brand"; value: SimpleIcon }
  | { type: "lucide"; value: LucideIcon }
  | { type: "slack" };
type CapabilityItem = { label: string; icon: CapabilityIcon };

const capabilityGroups: { label: string; items: CapabilityItem[] }[] = [
  {
    label: "Channels",
    items: [
      {
        label: "Agentum",
        icon: { type: "lucide", value: MessagesSquare },
      },
    ],
  },
  {
    label: "Skills",
    items: [
      { label: "Research", icon: { type: "lucide", value: Search } },
      { label: "Code review", icon: { type: "lucide", value: Code2 } },
      { label: "Writing", icon: { type: "lucide", value: PencilLine } },
    ],
  },
  {
    label: "Plugins",
    items: [
      { label: "GitHub", icon: { type: "brand", value: siGithub } },
      { label: "Linear", icon: { type: "brand", value: siLinear } },
      { label: "Slack", icon: { type: "slack" } },
    ],
  },
  {
    label: "Knowledge Base",
    items: [
      { label: "Product docs", icon: { type: "lucide", value: FileText } },
      {
        label: "Engineering handbook",
        icon: { type: "lucide", value: BookOpen },
      },
      { label: "Design system", icon: { type: "lucide", value: LayoutGrid } },
    ],
  },
];

function CapabilityBadgeIcon({ icon }: { icon: CapabilityIcon }) {
  if (icon.type === "slack") {
    return (
      <Image
        src={assetPath("/brands/slack.svg")}
        alt=""
        aria-hidden="true"
        width={14}
        height={14}
        className="size-3.5 shrink-0"
      />
    );
  }

  if (icon.type === "lucide") {
    const Icon = icon.value;
    return <Icon aria-hidden="true" className="size-3.5 shrink-0" />;
  }

  return (
    <svg
      aria-hidden="true"
      className="size-3.5 shrink-0"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d={icon.value.path} />
    </svg>
  );
}

export function ProfileCapabilities() {
  return (
    <section aria-label="Agent capabilities" className="mt-6 w-full space-y-4">
      {capabilityGroups.map(({ label, items }) => (
        <div key={label} className="space-y-2">
          <h2 className="text-xs font-normal leading-4 text-muted-foreground">
            {label}
          </h2>
          <div className="flex flex-wrap gap-2">
            {items.map((item) => (
              <Badge
                key={item.label}
                variant="secondary"
                className="h-6 gap-1.5 px-2.5 text-xs font-normal"
              >
                <CapabilityBadgeIcon icon={item.icon} />
                {item.label}
              </Badge>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
