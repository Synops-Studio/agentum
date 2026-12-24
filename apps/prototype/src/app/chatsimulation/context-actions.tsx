"use client";

import {
  GlobeIcon,
  PaperclipIcon,
  PlusIcon,
  TelescopeIcon,
} from "lucide-react";
import { ConversationMenu } from "@/components/conversation/conversation-menu";

export function ContextActions() {
  return (
    <ConversationMenu
      aria-label="Add context"
      align="start"
      icon={<PlusIcon />}
      className="pointer-events-auto [--lg-control-size:32px] [&_.lg-button[data-icon=only]]:!bg-transparent [&_.lg-button[data-icon=only]]:!shadow-none [&_.lg-button[data-icon=only]]:composer-tool-flat-glass [&_.lg-button[data-icon=only]]:[--lg-field-glass:transparent] [&_.lg-button[data-icon=only]]:[--lg-field-glass-active:transparent] [&_.lg-button[data-icon=only]]:[--lg-field-outline:transparent] [&_.lg-button[data-icon=only]]:[--lg-field-shade:transparent] [&_.lg-button[data-icon=only]]:[--lg-field-inner:transparent] [&_.lg-button[data-icon=only]]:[--lg-field-shine:0] [&_.lg-button[data-icon=only]]:[--lg-rim-shine:0] [&_.lg-button[data-icon=only]]:[--lg-edge:transparent] [&_.lg-button[data-icon=only]]:[--lg-drop:transparent] [&_.lg-button[data-icon=only]]:after:content-none"
      items={[
        { label: "Add Photos & Files", icon: <PaperclipIcon /> },
        "separator",
        { label: "Deep Research", icon: <TelescopeIcon /> },
        { label: "Web Search", icon: <GlobeIcon /> },
      ]}
    />
  );
}
