import type { Metadata } from "next";
import { ChatSimulation } from "./chat-simulation";

export const metadata: Metadata = {
  title: "Chat · AI Elements",
};

export default function ChatSimulationPage() {
  return <ChatSimulation />;
}
