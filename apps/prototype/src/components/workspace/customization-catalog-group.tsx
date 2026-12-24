import { assetPath } from "@/lib/asset-path";
import type { ReactNode } from "react";
import { Check, ChevronRight, type LucideIcon } from "lucide-react";
import { Item, ItemContent, ItemDescription } from "@/components/ui/item";
import { cn } from "@/lib/utils";

export type CatalogMetric = { text: string; Icon?: LucideIcon; accessiblePrefix?: string; iconClassName?: string };

export type CatalogEntry = {
  id?: string;
  name: string;
  subtitle?: string;
  description: string;
  status?: string;
  metrics?: CatalogMetric[];
} & ({ logo: string } | { icon: ReactNode; iconColor?: string });

export type CatalogGroup = { label: string; entries: CatalogEntry[] };

const previewCount = 6;
const moreIconCount = 3;

function CatalogEntryIcon({ entry, thumbnail = false }: { entry: CatalogEntry; thumbnail?: boolean }) {
  const iconColor = "iconColor" in entry ? entry.iconColor : undefined;
  const iconStyle = iconColor ? { color: iconColor, backgroundColor: `color-mix(in srgb, ${iconColor} 12%, var(--card))` } : undefined;

  return (
    <span
      aria-hidden="true"
      data-slot={thumbnail ? "catalog-preview-avatar" : "logo" in entry ? "plugin-icon" : "item-media"}
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden bg-surface-muted",
        thumbnail ? "size-7 rounded-full ring-2 ring-background [&>svg]:size-4" : "size-10 rounded-[1rem] [&>svg]:size-5",
      )}
      style={iconStyle}
    >
      {"logo" in entry ? <img src={assetPath(`/catalog-assets/${entry.logo}`)} alt="" loading="lazy" className="size-full object-cover" /> : entry.icon}
    </span>
  );
}

function CatalogEntryRow({ entry, descriptionLines }: { entry: CatalogEntry; descriptionLines: number }) {
  const { name, subtitle, description, status, metrics } = entry;

  return (
    <Item render={<li />} size="sm" className="min-w-0 flex-nowrap items-center gap-3 rounded-lg border-0 px-3 py-2.5 hover:bg-muted">
      <CatalogEntryIcon entry={entry} />
      <ItemContent className="min-w-0 gap-0.5">
        <div className="flex min-w-0 items-baseline gap-2 leading-5">
          <span className={cn("truncate text-sm font-medium", subtitle && "max-w-[70%] shrink-0")} title={name}>{name}</span>
          {subtitle ? <span className="min-w-0 truncate text-xs text-muted-foreground" title={subtitle}>{subtitle}</span> : null}
        </div>
        {description ? (
          <ItemDescription maxLines={descriptionLines} className="text-xs leading-4 [overflow-wrap:anywhere]" title={description}>
            {description}
          </ItemDescription>
        ) : null}
        {metrics ? (
          <div title="Sample statistics" className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums text-muted-foreground">
            {metrics.map(({ text, Icon, accessiblePrefix, iconClassName }) => (
              <span key={text} className="inline-flex items-center gap-1 whitespace-nowrap">
                {Icon ? <Icon aria-hidden="true" className={cn("size-3.5", iconClassName)} /> : null}
                {accessiblePrefix ? <span className="sr-only">{accessiblePrefix} </span> : null}{text}
              </span>
            ))}
          </div>
        ) : null}
      </ItemContent>
      {status ? (
        <span className="inline-flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
          <Check aria-hidden="true" className="size-3.5" />{status}
        </span>
      ) : null}
    </Item>
  );
}

export function CustomizationCatalogGroup({ group, descriptionLines, preview, onOpen }: {
  group: CatalogGroup;
  descriptionLines: number;
  preview: boolean;
  onOpen?: () => void;
}) {
  const entries = preview && onOpen ? group.entries.slice(0, previewCount) : group.entries;
  const remaining = group.entries.length - entries.length;

  return (
    <section aria-label={group.label}>
      {onOpen ? (
        <h2 className="mb-2 text-sm font-semibold">
          <button type="button" className="rounded-sm text-start hover:underline focus-visible:outline-2 focus-visible:outline-ring" onClick={onOpen}>
            {group.label}
          </button>
        </h2>
      ) : null}
      <ul className="grid grid-cols-1 gap-x-5 md:grid-cols-2">
        {entries.map((entry) => <CatalogEntryRow key={entry.id ?? entry.name} entry={entry} descriptionLines={descriptionLines} />)}
      </ul>
      {remaining > 0 ? (
        <button
          type="button"
          aria-label={`${remaining} more in ${group.label}`}
          onClick={onOpen}
          className="group/more mt-1 inline-flex min-h-10 items-center gap-2 rounded-sm px-3 py-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <span aria-hidden="true" className="flex shrink-0 [&>span+span]:-ms-1.5">
            {group.entries.slice(entries.length, entries.length + moreIconCount).map((entry) => (
              <CatalogEntryIcon key={entry.id ?? entry.name} entry={entry} thumbnail />
            ))}
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-muted font-medium tabular-nums ring-2 ring-background">+{remaining}</span>
          </span>
          <span aria-hidden="true" className="inline-flex items-center gap-0.5">
            More <ChevronRight className="size-3 transition-transform group-hover/more:translate-x-0.5 motion-reduce:transform-none" />
          </span>
        </button>
      ) : null}
    </section>
  );
}
