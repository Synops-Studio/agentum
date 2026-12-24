"use client";

import { useMemo, useState } from "react";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import type { MenuEntry } from "glisse";

import { ConversationMenu } from "@/components/conversation/conversation-menu";

type ActivityMode = "Daily" | "Weekly" | "Cumulative";

type ActivityDay = {
  date: Date;
  tokens: number;
};

const DAY_MS = 24 * 60 * 60 * 1000;
const SAMPLE_END_DATE = Date.UTC(2026, 11, 5);
const ACTIVITY_MODES: ActivityMode[] = ["Daily", "Weekly", "Cumulative"];
const INTENSITY = [0, 22, 42, 68, 100];

function makeSampleDays(): ActivityDay[] {
  const firstDay = SAMPLE_END_DATE - 363 * DAY_MS;

  return Array.from({ length: 364 }, (_, index) => {
    const wave = (index * 47 + index * index * 13 + 19) % 101;
    const quietPeriod = index < 218;
    const noActivityThreshold = quietPeriod ? 83 : 43;
    const tokens =
      wave < noActivityThreshold
        ? 0
        : 350 + ((wave * wave * 17 + index * 947) % 64_650);

    return {
      date: new Date(firstDay + index * DAY_MS),
      tokens,
    };
  });
}

const sampleDays = makeSampleDays();

function formatDay(date: Date) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function getActivityLevel(tokens: number) {
  if (tokens === 0) return 0;
  if (tokens < 2_500) return 1;
  if (tokens < 10_000) return 2;
  if (tokens < 30_000) return 3;
  return 4;
}

function colorForLevel(level: number) {
  if (level === 0) return "var(--muted)";
  return `color-mix(in oklch, var(--primary) ${INTENSITY[level]}%, var(--muted))`;
}

export function TokenActivity() {
  const [mode, setMode] = useState<ActivityMode>("Daily");
  const displayValues = useMemo(() => {
    const weeklyTotals = new Array(52).fill(0) as number[];
    const cumulativeTotals: number[] = [];
    let runningTotal = 0;

    sampleDays.forEach((day, index) => {
      weeklyTotals[Math.floor(index / 7)] += day.tokens;
      runningTotal += day.tokens;
      cumulativeTotals.push(runningTotal);
    });

    return sampleDays.map((day, index) => ({
      date: day.date,
      tokens:
        mode === "Weekly"
          ? weeklyTotals[Math.floor(index / 7)]
          : mode === "Cumulative"
            ? cumulativeTotals[index]
            : day.tokens,
      tooltipDate:
        mode === "Weekly"
          ? `Week of ${formatDay(sampleDays[Math.floor(index / 7) * 7].date)}`
          : formatDay(day.date),
    }));
  }, [mode]);

  const months = Array.from({ length: 12 }, (_, index) =>
    new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" }).format(
      new Date(Date.UTC(2026, index, 1)),
    ),
  );
  const modeItems: MenuEntry[] = ACTIVITY_MODES.map((item) => ({
    label: item,
    icon: mode === item ? (
      <CheckIcon aria-hidden="true" className="size-4" />
    ) : undefined,
    onSelect: () => setMode(item),
  }));

  return (
    <section
      aria-labelledby="token-activity-title"
      className="mt-10 w-full pb-2"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="token-activity-title" className="text-lg font-semibold">
          Token activity
        </h2>
        <ConversationMenu
          aria-label="Token activity range"
          align="end"
          icon={
            <span className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-normal text-muted-foreground">
              {mode}
              <ChevronDownIcon aria-hidden="true" className="size-3.5" />
            </span>
          }
          items={modeItems}
          className="[&_.lg-button[data-icon=only]]:!w-auto [&_.lg-button[data-icon=only]]:!px-3"
        />
      </div>

      <div className="overflow-x-auto overscroll-x-contain pb-2">
        <div className="min-w-[570px] sm:min-w-0">
          <div
            role="grid"
            aria-label={`${mode} token activity over the past year`}
            className="grid w-full grid-cols-[repeat(52,minmax(0,1fr))] gap-0.5"
            key={mode}
          >
            {Array.from({ length: 52 }, (_, weekIndex) => (
              <div
                key={weekIndex}
                role="row"
                className="grid min-w-0 grid-rows-7 gap-0.5"
              >
                {displayValues
                  .slice(weekIndex * 7, weekIndex * 7 + 7)
                  .map(({ date, tokens, tooltipDate }, dayIndex) => {
                    const level = getActivityLevel(tokens);
                    const tokenLabel = tokens.toLocaleString("en-US");

                    return (
                      <div
                        key={date.toISOString()}
                        role="gridcell"
                        aria-label={`${tooltipDate}: ${tokenLabel} tokens`}
                        title={`${tooltipDate} · ${tokenLabel} tokens`}
                        data-index={weekIndex * 7 + dayIndex}
                        data-level={level}
                        className="token-activity-cell-enter aspect-square w-full min-w-0 max-w-[9px] justify-self-center rounded-[45%] ring-1 ring-border/30 transition-transform hover:scale-150"
                        style={{
                          backgroundColor: colorForLevel(level),
                          animationDelay: `${(weekIndex * 7 + dayIndex) * 2}ms`,
                        }}
                      />
                    );
                  })}
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="mt-2 grid w-full grid-cols-12 text-[11px] text-muted-foreground"
          >
            {months.map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-4 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-1.5" aria-label="Less to more tokens">
          <span>Less</span>
          {INTENSITY.map((intensity, index) => (
            <span
              key={intensity}
              aria-hidden="true"
              className="size-3 rounded-[3px] ring-1 ring-border/30"
              style={{ backgroundColor: colorForLevel(index) }}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </section>
  );
}
