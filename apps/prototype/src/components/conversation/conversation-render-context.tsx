"use client";

import { createContext, useContext } from "react";

const AssistantMessagesInBubblesContext = createContext(false);

export function useAssistantMessagesInBubbles() {
  return useContext(AssistantMessagesInBubblesContext);
}

export const AssistantMessagesInBubblesProvider =
  AssistantMessagesInBubblesContext.Provider;
