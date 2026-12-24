"use client";

import type { FormEvent, ReactNode } from "react";
import { ArrowUpIcon } from "lucide-react";
import { Button, Glass } from "glisse";

import { cn } from "cn";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
} from "@/components/ui/input-group";

export type ComposerProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  placeholder?: string;
  busy?: boolean;
  disabled?: boolean;
  toolbarStart?: ReactNode;
  toolbarEnd?: ReactNode;
  className?: string;
  formClassName?: string;
};

export function Composer({
  value,
  onChange,
  onSubmit,
  placeholder = "Ask the agent...",
  busy = false,
  disabled = false,
  toolbarStart,
  toolbarEnd,
  className = "px-0 pt-0 pb-3",
  formClassName,
}: ComposerProps) {
  return (
    <div className={cn("pointer-events-none", className)}>
      <form
        className={cn("pointer-events-none relative w-full", formClassName)}
        onSubmit={onSubmit}
      >
        <Glass
          interactive
          className="pointer-events-none relative w-full rounded-3xl !bg-composer-bg outline outline-1 outline-selected outline-offset-[-1px] [&_.lg-button]:[--lg-press-stretch:none]"
        >
          <InputGroup className="pointer-events-none relative z-10 h-auto border-0 bg-transparent shadow-none has-[[data-slot=input-group-control]:focus-visible]:!ring-0">
            <InputGroupTextarea
              value={value}
              onChange={(event) => onChange(event.target.value)}
              placeholder={placeholder}
              aria-label="Message"
              className="pointer-events-auto min-h-14 select-text"
              disabled={disabled}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
            />
            <InputGroupAddon
              align="block-end"
              className="pointer-events-none pt-1"
            >
              {toolbarStart}
              <div className="ml-auto flex items-center gap-2">
                {toolbarEnd}
                <Button
                  type="submit"
                  variant="filled"
                  tint="var(--primary)"
                  icon={<ArrowUpIcon />}
                  aria-label="Send message"
                  disabled={disabled || busy || value.trim().length === 0}
                  size="md"
                  className="pointer-events-auto"
                />
              </div>
            </InputGroupAddon>
          </InputGroup>
        </Glass>
      </form>
    </div>
  );
}
