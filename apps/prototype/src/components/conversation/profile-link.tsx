import type { ReactNode } from "react";
import Link from "next/link";
import { Glass } from "glisse";

import { cn } from "cn";

export type ProfileLinkProps = {
  title: ReactNode;
  description?: ReactNode;
  descriptionClassName?: string;
  className?: string;
};

export function ProfileLink({
  title,
  description,
  descriptionClassName,
  className,
}: ProfileLinkProps) {
  return (
    <Glass
      interactive
      className="relative h-10 w-full rounded-full pointer-coarse:h-11 [--lg-glass:var(--lg-field-glass)]"
    >
      <Link
        href="/chatsimulation/profile"
        aria-label="Open Agentum profile"
        draggable={false}
        className={cn(
          "relative z-10 flex h-full w-full cursor-pointer select-none items-center justify-center rounded-full px-3 text-center leading-[1.2]",
          className,
        )}
      >
        <span className="relative flex min-w-0 flex-col items-center">
          <span className="max-w-full truncate text-[15px] font-semibold">
            {title}
          </span>
          {description != null && description !== false ? (
            <span
              className={cn(
                "max-w-full truncate text-xs font-normal text-muted-foreground",
                descriptionClassName,
              )}
            >
              {description}
            </span>
          ) : null}
        </span>
      </Link>
    </Glass>
  );
}
