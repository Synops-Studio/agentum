import { ProgressiveBlur } from "@/components/ui/progressive-blur";

export function ConversationHeaderBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-20"
    >
      <ProgressiveBlur position="top" size="100%" strength={3} layers={8} />
      <div className="absolute inset-0 bg-linear-to-b from-surface-canvas/70 via-surface-canvas/35 to-transparent" />
    </div>
  );
}
