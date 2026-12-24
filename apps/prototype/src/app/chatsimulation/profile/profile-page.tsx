"use client";

import { assetPath } from "@/lib/asset-path";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "glisse";
import { CopyIcon } from "lucide-react";

import {
  ConversationBackButton,
  ConversationHeaderBackground,
} from "@/components/conversation";
import { ProfileActions } from "./profile-actions";
import { ProfileCapabilities } from "./profile-capabilities";
import { ProfileDetails, type ProfileDetailItem } from "./profile-details";
import { ProfileRating } from "./profile-rating";
import { SharedContent } from "./shared-content";
import { TokenActivity } from "./token-activity";

const profileDetails: ProfileDetailItem[] = [
  { id: "name", title: "Name", value: "Agentum" },
  {
    id: "username",
    title: "Username",
    value: "@agentum",
    action: (
      <button
        type="button"
        aria-label="Copy username"
        title="Copy username"
        className="shrink-0 rounded-sm text-primary transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        onClick={() => void navigator.clipboard?.writeText("@agentum")}
      >
        <CopyIcon aria-hidden="true" className="size-4" />
      </button>
    ),
  },
  { id: "birthday", title: "Birthday", value: "Dec 5, 2026" },
  { id: "bio", title: "Bio", value: "AI assistant for thoughtful work." },
];

export function ProfilePage() {
  const router = useRouter();

  return (
    <main className="relative isolate min-h-dvh bg-surface-canvas text-foreground dark:bg-black">
      <header className="sticky inset-x-0 top-0 z-50 isolate h-14 bg-transparent">
        <ConversationHeaderBackground />
        <ConversationBackButton
          onBack={() => router.push("/chatsimulation")}
          className="!left-4 z-30"
        />
        <Button
          type="button"
          variant="glass"
          size="lg"
          className="!absolute !right-4 !top-2 z-30 !h-10 px-4 pointer-coarse:!top-1.5 pointer-coarse:!h-11"
        >
          Edit
        </Button>
      </header>
      <div className="relative mx-auto w-full max-w-[44rem] px-4">
        <section className="-mt-14 flex w-full flex-col items-center px-6 pt-12 pb-3 text-center">
          <Image
            src={assetPath("/profile-avatar.png")}
            alt="Agentum profile"
            width={128}
            height={128}
            priority
            className="size-32 rounded-full object-cover"
          />
        </section>
        <section className="sticky top-2 z-[60] -mx-4 flex h-10 flex-col items-center justify-center bg-transparent px-4 text-center pointer-events-none pointer-coarse:top-1.5 pointer-coarse:h-11">
          <h1 className="text-[15px] font-semibold leading-[1.2]">Agentum</h1>
          <p className="text-xs font-normal leading-4 text-muted-foreground">
            Thinking...
          </p>
        </section>
        <ProfileRating />
        <ProfileActions />
        <ProfileDetails items={profileDetails} />
        <ProfileCapabilities />
        <TokenActivity />
        <SharedContent />
      </div>
    </main>
  );
}
