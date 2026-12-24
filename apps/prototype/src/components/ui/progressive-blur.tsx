import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "cn";

type Edge = "top" | "right" | "bottom" | "left";

export type ProgressiveBlurProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  position?: Edge;
  size?: string;
  strength?: number;
  layers?: number;
};

export function ProgressiveBlur({
  position = "bottom",
  size = "5rem",
  strength = 14,
  layers = 8,
  className,
  style,
  ...props
}: ProgressiveBlurProps) {
  const count = Number.isFinite(layers)
    ? Math.max(2, Math.min(12, Math.round(layers)))
    : 8;
  const maximumBlur = Number.isFinite(strength) ? Math.max(0, strength) : 14;
  const horizontal = position === "left" || position === "right";
  const dimensions: CSSProperties = horizontal
    ? { top: 0, bottom: 0, [position]: 0, width: size }
    : { left: 0, right: 0, [position]: 0, height: size };

  return (
    <div
      {...props}
      aria-hidden="true"
      className={cn("pointer-events-none absolute", className)}
      style={{ ...dimensions, ...style }}
    >
      {Array.from({ length: count }, (_, index) => {
        const step = 100 / (count + 1);
        const start = index * step;
        const mask = `linear-gradient(to ${position}, transparent ${start}%, black ${start + step}%, black ${start + 2 * step}%, transparent ${start + 3 * step}%)`;
        const blur = `blur(${(maximumBlur * (index + 1)) / count}px)`;

        return (
          <span
            key={index}
            className="absolute inset-0"
            style={{
              backdropFilter: blur,
              WebkitBackdropFilter: blur,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        );
      })}
    </div>
  );
}
