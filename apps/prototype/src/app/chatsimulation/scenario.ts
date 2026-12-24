import { createChat } from "@shadcn/helpers/ai-sdk";
import type { UIDataTypes, UIMessage } from "ai";
import { aiElementScenarios } from "./scenarios/ai-elements";

type Tools = {
  runCommand: {
    input: { command: string };
    output: { stdout: string };
  };
};

export type ChatMessage = UIMessage<unknown, UIDataTypes, Tools>;

const tick = String.fromCharCode(96);
const fence = tick.repeat(3);

const baseChat = createChat<ChatMessage>()
  .user("Add a dark mode toggle to the settings page.")
  .sleep(600)
  .assistant(({ writer }) => {
    writer.reasoning(
      "I need to know how themes are set up before I add a toggle. If next-themes is already in the layout, the toggle only has to call setTheme.",
    );
    writer.sleep(400);
    writer
      .tool("runCommand", { input: { command: "rg -l ThemeProvider app" } })
      .sleep(800)
      .output({ stdout: "app/layout.tsx" });
    writer.sleep(500);
    writer.text(
      [
        "next-themes is already set up in " +
          tick +
          "app/layout.tsx" +
          tick +
          ", so the toggle only has to call " +
          tick +
          "setTheme" +
          tick +
          ".",
        "",
        "**Changes**",
        "",
        "- Added " +
          tick +
          "components/mode-toggle.tsx" +
          tick +
          " with a Light and Dark option.",
        "- Put " +
          tick +
          "<ModeToggle />" +
          tick +
          " next to the Appearance heading in " +
          tick +
          "app/settings/page.tsx" +
          tick +
          ".",
        "",
        fence + "tsx",
        "const { setTheme } = useTheme()",
        fence,
      ].join("\n"),
    );
  })
  .user("Make it follow the system setting by default.")
  .sleep(600)
  .assistant(({ writer }) => {
    writer.reasoning(
      "The default theme lives on the ThemeProvider. I should check what it is set to now.",
    );
    writer.sleep(400);
    writer
      .tool("runCommand", {
        input: { command: "rg -n defaultTheme app/layout.tsx" },
      })
      .sleep(800)
      .output({
        stdout: '12:  <ThemeProvider attribute="class" defaultTheme="light">',
      });
    writer.sleep(500);
    writer.text(
      [
        "It was set to " +
          tick +
          "light" +
          tick +
          ". I updated the " +
          tick +
          "ThemeProvider" +
          tick +
          " in " +
          tick +
          "app/layout.tsx" +
          tick +
          ":",
        "",
        fence + "tsx",
        '<ThemeProvider attribute="class" defaultTheme="system" enableSystem>',
        fence,
        "",
        "New visitors now get the theme from their OS. The toggle also has a **System** option, so anyone who picked Light or Dark can switch back.",
      ].join("\n"),
    );
  })
  .user("Run the build before I ship it.")
  .sleep(600)
  .assistant(({ writer }) => {
    writer
      .tool("runCommand", { input: { command: "pnpm build" } })
      .sleep(1600)
      .output({
        stdout:
          "▲ Next.js 16.0.0\n\n✓ Compiled successfully in 4.2s\n✓ Linting and checking validity of types\n✓ Generating static pages (12/12)",
      });
    writer.sleep(500);
    writer.text(
      [
        "The build passes, so it is ready to ship.",
        "",
        "- Compiled in **4.2s**.",
        "- No lint or type errors.",
        "- Generated all **12** static pages.",
      ].join("\n"),
    );
  });

export const chat = aiElementScenarios.reduce(
  (script, scenario) =>
    script
      .user(scenario.prompt)
      .sleep(600)
      .assistant(({ writer }) => {
        writer.text(scenario.response).sleep(220);
        if (scenario.part.kind === "source-url") {
          writer.sourceUrl(scenario.part.source);
        } else {
          writer.data(scenario.part as never);
        }
      }),
  baseChat,
)
  .user("Can you remove the generated build folder?")
  .sleep(500)
  .assistant(({ writer }) => {
    writer.reasoning("This removes only generated build output, so I will ask first.");
    writer.tool("runCommand", {
      input: { command: "rm -rf .next" },
      needsApproval: true,
      output: { stdout: "Removed the .next build output." },
    });
  })
  .assistant(({ writer, toolCall }) => {
    writer.text(
      toolCall?.approved
        ? "The generated build folder was removed."
        : "I left the generated build folder in place.",
    );
  });

export const initialMessages = chat.get(0);
export const transport = chat.transport({
  delayMs: 16,
  fallback:
    "This demo only knows the scripted turns. Press reset to start over.",
});

export function getMessageText(message: ChatMessage | null) {
  if (!message) return "";
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("");
}
