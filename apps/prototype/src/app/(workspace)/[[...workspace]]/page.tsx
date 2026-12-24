const projectIds = ["agentum", "support", "raino", "launch", "synops", "brand"];
const tabs = ["chats", "tasks", "drive", "knowledge", "analytics"];
const groups: Record<string, string[]> = {
  plugins: ["platform-tools", "developer-tools", "productivity", "communication", "social-networks", "shopping", "travel-maps"],
  skills: ["productivity", "research", "writing-content", "operations"],
  knowledge: ["team-knowledge", "customer-support", "marketing-sales", "people-operations"],
  agents: ["top-picks", "customer-support", "research-analysis", "writing-content"],
};
export function generateStaticParams() {
  const paths: string[][] = [[], ["projects"], ["studio"], ["library"], ["customization"]];
  for (const id of projectIds) {
    paths.push(["projects", id]);
    for (const tab of tabs) paths.push(["projects", id, tab]);
    for (const folder of [["documents"], ["documents", "archive"], ["planning"]]) paths.push(["projects", id, "drive", ...folder]);
  }
  for (const [tab, categories] of Object.entries(groups)) {
    paths.push(["customization", tab]);
    for (const category of categories) paths.push(["customization", tab, category]);
  }
  for (const folder of ["agentum-drive", "google-drive", "telegram", "instagram", "bale", "eitaa", "rubika"]) paths.push(["library", folder]);
  for (const [parent, children] of Object.entries({"agentum-drive": ["personal", "agentum", "synops"], "google-drive": ["shared", "google-projects"]})) for (const child of children) paths.push(["library", parent, child]);
  for (const agent of ["sara", "reza", "parisa", "kian"]) paths.push(["home", "agents", agent]);
  for (const chat of ["Workspace design review", "Course catalog planning", "Customer response guidelines", "Launch announcement", "Customization feedback", "Preview implementation"]) paths.push(["home", "chats", chat]);
  return paths.map((workspace) => ({ workspace }));
}
export default function WorkspacePage() { return null; }
