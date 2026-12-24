import {
  BellIcon,
  EllipsisIcon,
  PhoneCallIcon,
  SearchIcon,
  Share2Icon,
} from "lucide-react";
import { Button } from "glisse";

const profileActions = [
  { label: "Call", icon: <PhoneCallIcon /> },
  { label: "Notification", icon: <BellIcon /> },
  { label: "Search", icon: <SearchIcon /> },
  { label: "Share", icon: <Share2Icon /> },
  { label: "More", icon: <EllipsisIcon /> },
];

export function ProfileActions() {
  return (
    <section
      aria-label="Profile actions"
      className="relative z-0 mx-auto w-full max-w-lg px-0 pt-[26px] sm:px-4"
    >
      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {profileActions.map(({ label, icon }) => (
          <Button
            key={label}
            type="button"
            variant="glass"
            size="lg"
            icon={icon}
            aria-label={label}
            className="!h-16 w-full !flex-col !gap-1.5 !rounded-2xl px-1 !py-2 text-muted-foreground sm:!h-[72px]"
          >
            <span className="text-[11px] font-normal leading-none">{label}</span>
          </Button>
        ))}
      </div>
    </section>
  );
}
