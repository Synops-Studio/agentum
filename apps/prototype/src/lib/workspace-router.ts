"use client";

import { useRouter } from "next/navigation";

export function useWorkspaceRouter() {
  const router = useRouter();
  return {
    push(path: string) {
      if (process.env.NEXT_PUBLIC_BASE_PATH) {
        window.history.pushState(null, "", `${process.env.NEXT_PUBLIC_BASE_PATH}${path}`);
      } else {
        router.push(path);
      }
    },
  };
}
