import type { ReactNode } from "react";

export type ProfileDetailItem = {
  id: string;
  title: string;
  value: ReactNode;
  action?: ReactNode;
};

export function ProfileDetails({ items }: { items: readonly ProfileDetailItem[] }) {
  return (
    <section aria-label="Profile information" className="mt-8 w-full">
      <div role="list" className="w-full overflow-hidden rounded-[28px] bg-secondary px-4">
        {items.map((item, index) => (
          <div key={item.id} role="listitem" className="relative py-2">
            <div className="text-xs leading-4 text-muted-foreground">
              {item.title}
            </div>
            <div
              className={`mt-0.5 pe-8 text-sm leading-5 ${item.id === "username" ? "text-primary" : "text-foreground"}`}
            >
              {item.value}
            </div>
            {item.action ? (
              <span className="absolute end-0 top-1/2 -translate-y-1/2">
                {item.action}
              </span>
            ) : null}
            {index < items.length - 1 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-border/70"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
