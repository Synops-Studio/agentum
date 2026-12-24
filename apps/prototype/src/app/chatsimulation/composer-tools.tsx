"use client";

import { useState } from "react";
import {
  BrainIcon,
  CheckIcon,
  MicIcon,
  MicOffIcon,
} from "lucide-react";
import { Button, type MenuEntry } from "glisse";
import { ConversationMenu } from "@/components/conversation/conversation-menu";

const models = [
  { value: "gpt-5", label: "GPT-5" },
  { value: "gpt-5-mini", label: "GPT-5 mini" },
  { value: "claude-sonnet-4-5", label: "Claude Sonnet 4.5" },
  { value: "claude-haiku-4-5", label: "Claude Haiku 4.5" },
] as const;

const reasoningEfforts = ["Low", "Medium", "High"] as const;

function VoiceInputButton() {
  const [recording, setRecording] = useState(false);

  return (
    <Button
      type="button"
      variant="glass"
      size="md"
      icon={recording ? <MicOffIcon /> : <MicIcon />}
      aria-label={recording ? "Stop voice input" : "Start voice input"}
      aria-pressed={recording}
      className="pointer-events-auto !bg-transparent !shadow-none composer-tool-flat-glass [--lg-field-glass:transparent] [--lg-field-glass-active:transparent] [--lg-field-outline:transparent] [--lg-field-shade:transparent] [--lg-field-inner:transparent] [--lg-field-shine:0] [--lg-rim-shine:0] [--lg-edge:transparent] [--lg-drop:transparent] after:content-none focus-visible:outline-none"
      onClick={() => setRecording((current) => !current)}
    />
  );
}

function ModelSelectorMenu() {
  const [model, setModel] = useState<(typeof models)[number]["value"]>("gpt-5");
  const [effort, setEffort] = useState<(typeof reasoningEfforts)[number]>("Medium");
  const selectedModel = models.find((item) => item.value === model) ?? models[0];

  const items: MenuEntry[] = [
    { label: "Model", disabled: true },
    ...models.map((item) => ({
      label: item.label,
      icon: model === item.value ? <CheckIcon /> : undefined,
      onSelect: () => setModel(item.value),
    })),
    "separator",
    { label: "Thinking effort", disabled: true },
    ...reasoningEfforts.map((item) => ({
      label: item,
      icon: effort === item ? <CheckIcon /> : undefined,
      onSelect: () => setEffort(item),
    })),
  ];

  return (
    <ConversationMenu
      aria-label="Choose model and thinking effort"
      align="start"
      icon={
        <span className="flex items-center whitespace-nowrap text-xs font-normal text-muted-foreground">
          <BrainIcon className="size-5 shrink-0 sm:hidden" aria-hidden="true" />
          <span className="hidden sm:inline">{selectedModel.label} · {effort}</span>
        </span>
      }
      className="pointer-events-auto [--lg-control-size:32px] sm:[&_.lg-button[data-icon=only]]:!w-auto sm:[&_.lg-button[data-icon=only]]:!px-2 [&_.lg-button[data-icon=only]]:text-muted-foreground [&_.lg-button[data-icon=only]]:!bg-transparent [&_.lg-button[data-icon=only]]:!shadow-none [&_.lg-button[data-icon=only]]:composer-tool-flat-glass [&_.lg-button[data-icon=only]]:[--lg-field-glass:transparent] [&_.lg-button[data-icon=only]]:[--lg-field-glass-active:transparent] [&_.lg-button[data-icon=only]]:[--lg-field-outline:transparent] [&_.lg-button[data-icon=only]]:[--lg-field-shade:transparent] [&_.lg-button[data-icon=only]]:[--lg-field-inner:transparent] [&_.lg-button[data-icon=only]]:[--lg-field-shine:0] [&_.lg-button[data-icon=only]]:[--lg-rim-shine:0] [&_.lg-button[data-icon=only]]:[--lg-edge:transparent] [&_.lg-button[data-icon=only]]:[--lg-drop:transparent] [&_.lg-button[data-icon=only]]:after:content-none [&_.lg-button[data-icon=only]]:focus-visible:outline-none"
      items={items}
    />
  );
}

export function ComposerTools() {
  return (
    <>
      <ModelSelectorMenu />
      <VoiceInputButton />
    </>
  );
}
