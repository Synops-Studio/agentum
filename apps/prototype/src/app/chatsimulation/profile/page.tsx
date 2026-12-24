import type { Metadata } from "next";
import { ProfilePage } from "./profile-page";

export const metadata: Metadata = {
  title: "Agentum profile · Chat",
};

export default function AgentumProfilePage() {
  return <ProfilePage />;
}
