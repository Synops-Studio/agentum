import type { ReactNode } from "react";
import { cn } from "cn";

export type PageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  search?: ReactNode;
  actions?: ReactNode;
  className?: string;
};

export function PageHeader({
  title,
  description,
  search,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3",
        search && "md:grid-cols-[minmax(0,1fr)_minmax(0,18rem)_auto] md:gap-x-5",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <div className="font-medium">{title}</div>
        {description ? (
          <div className="text-sm text-muted-foreground">{description}</div>
        ) : null}
      </div>
      {search ? (
        <div className="col-span-2 row-start-2 min-w-0 md:col-span-1 md:col-start-2 md:row-start-1">
          {search}
        </div>
      ) : null}
      {actions ? (
        <div className={cn("col-start-2 row-start-1 justify-self-end self-start md:self-center", search && "md:col-start-3")}>
          {actions}
        </div>
      ) : null}
    </header>
  );
}
