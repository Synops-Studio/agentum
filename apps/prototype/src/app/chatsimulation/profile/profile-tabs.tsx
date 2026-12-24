"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Glass } from "glisse";

type ProfileTab = { value: string; label: string };

const trackGlassStyle = {
  "--lg-glass": "var(--lg-field-glass)",
  "--lg-saturate": "var(--lg-field-saturate)",
  "--lg-gain": "var(--lg-field-gain)",
  "--lg-rim-shine": "var(--lg-field-shine)",
  "--lg-rim-lit": "along",
} as CSSProperties;

type LensPosition = { left: number; width: number };

export function ProfileTabs({
  items,
  value,
  onValueChange,
}: {
  items: readonly ProfileTab[];
  value: string;
  onValueChange: (value: string) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const [lens, setLens] = useState<LensPosition | null>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateLens = () => {
      const tab = tabRefs.current.get(value);
      if (!tab) return;

      const trackRect = track.getBoundingClientRect();
      const tabRect = tab.getBoundingClientRect();
      setLens({
        left: tabRect.left - trackRect.left + track.scrollLeft,
        width: tabRect.width,
      });
    };

    updateLens();
    const observer = new ResizeObserver(updateLens);
    observer.observe(track);
    for (const tab of tabRefs.current.values()) observer.observe(tab);

    return () => observer.disconnect();
  }, [items, value]);

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const direction = getComputedStyle(trackRef.current!).direction;
    const forwardKey = direction === "rtl" ? "ArrowLeft" : "ArrowRight";
    const backwardKey = direction === "rtl" ? "ArrowRight" : "ArrowLeft";
    let targetIndex: number | undefined;

    if (event.key === forwardKey) targetIndex = (index + 1) % items.length;
    if (event.key === backwardKey) targetIndex = (index + items.length - 1) % items.length;
    if (event.key === "Home") targetIndex = 0;
    if (event.key === "End") targetIndex = items.length - 1;
    if (targetIndex === undefined) return;

    event.preventDefault();
    const target = items[targetIndex];
    onValueChange(target.value);
    tabRefs.current.get(target.value)?.focus();
  }

  return (
    <div
      ref={trackRef}
      role="tablist"
      aria-label="Shared content types"
      className="relative flex w-max min-w-full items-center rounded-full p-1"
    >
      <Glass
        aria-hidden="true"
        className="pointer-events-none !absolute !inset-0 z-0 !rounded-full"
        style={trackGlassStyle}
      />
      {lens && (
        <Glass
          aria-hidden="true"
          className="pointer-events-none !absolute !bottom-1 !top-1 z-[1] !rounded-full transition-[left,width] duration-250 ease-out"
          style={{
            ...trackGlassStyle,
            "--lg-glass": "var(--lg-field-glass-active)",
            left: lens.left,
            width: lens.width,
          } as CSSProperties}
        />
      )}
      {items.map((item, index) => (
        <button
          key={item.value}
          ref={(element) => {
            if (element) tabRefs.current.set(item.value, element);
            else tabRefs.current.delete(item.value);
          }}
          id={`shared-content-tab-${item.value}`}
          type="button"
          role="tab"
          aria-selected={value === item.value}
          aria-controls={`shared-content-panel-${item.value}`}
          tabIndex={value === item.value ? 0 : -1}
          onClick={() => onValueChange(item.value)}
          onKeyDown={(event) => onTabKeyDown(event, index)}
          className={`relative z-10 flex h-8 w-fit flex-none items-center justify-center whitespace-nowrap rounded-full px-3 text-sm font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${
            value === item.value
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
