import { assetPath } from "@/lib/asset-path";
import type { ReactNode } from "react";
import Image from "next/image";
import { Toolbar, type MenuEntry } from "glisse";

import { cn } from "cn";
import { ConversationMenu } from "./conversation-menu";
import { ConversationBackButton } from "./conversation-back-button";
import { ConversationHeaderBackground } from "./conversation-header-background";
import { ProfileLink } from "./profile-link";
export type ConversationHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  descriptionClassName?: string;
  profileMenu: MenuEntry[];
  onBack?: () => void;
  className?: string;
};

export function ConversationHeader({
  title,
  description,
  descriptionClassName,
  profileMenu,
  onBack,
  className,
}: ConversationHeaderProps) {
  const profile = (
    <ConversationMenu
      aria-label="Profile and conversation settings"
      align="end"
      icon={
        <Image
          src={assetPath("/profile-avatar.png")}
          alt=""
          width={36}
          height={36}
          className="size-9 rounded-full object-cover"
        />
      }
      className="profile-avatar-menu relative z-20 pointer-events-auto [--lg-control-size:40px] pointer-coarse:[--lg-control-size:44px] [&_.lg-button[data-icon=only]]:!p-0 [&_.lg-button[data-icon=only]]:!rounded-full [&_.lg-button[data-icon=only]]:overflow-hidden"
      items={profileMenu}
    />
  );

  return (
    <header
      className={cn(
        "relative isolate flex h-14 items-start bg-transparent px-4 pt-2 pointer-coarse:pt-1.5",
        className,
      )}
    >
      <ConversationHeaderBackground />
      <Toolbar
        aria-label="Conversation header"
        className="!grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2 [&>.lg-toolbar-slot:first-child]:justify-self-start [&>.lg-toolbar-slot:nth-child(2)]:justify-self-center [&>.lg-toolbar-slot:last-child]:justify-self-end"
        items={[
          <ConversationBackButton
            key="back"
            onBack={onBack}
            className="!static !left-auto !top-auto"
          />,
          <div
            key="title"
            className="w-[min(16rem,calc(100vw-13rem))] max-w-[20rem]"
          >
            <ProfileLink
              title={title}
              description={description}
              descriptionClassName={descriptionClassName}
            />
          </div>,
          profile,
        ]}
      />
    </header>
  );
}
