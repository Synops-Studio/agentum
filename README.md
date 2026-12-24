# AI Elements Chat

A single-page Persian RTL conversation using the current shadcn AI Elements patterns and shadcn/ui primitives. All conversation content is local demo data; no AI service is connected.

## Workspace

The pnpm monorepo contains the Next.js application at `apps/prototype`. Install dependencies from the workspace root with `pnpm install`.

The main pages have direct URLs: `/`, `/projects`, `/studio`, `/library`, and `/customization`. Project tabs and folders, customization tabs and categories, library folders, and home conversations also have their own URLs. For example, `/projects/agentum/tasks` and `/customization/agents`. Demo changes remain in memory and are not persisted across reloads.

## Run

```bash
pnpm dev
```

## Components

The reusable AI Elements exports are in `apps/prototype/src/components/ai-elements/index.ts`. The page combines Chat, Message, Prompt Input, Model Selector, Chain of Thought, Reasoning, Trace, Tool, Plan, Task, Queue, Subagent, Checkpoint, Confirmation, Context, File Tree, Inline Citation, Sources, Stack Trace, Terminal, Test Results and Suggestion. Attachment and Questionnaire are included as supporting patterns.

AI Elements are copyable patterns rather than an npm package. Their shadcn/ui primitives were added with the official shadcn CLI. The app uses the default neutral shadcn theme and Tailwind utility classes. Glisse remains installed in `package.json`; the composer uses the shadcn Input Group to keep the default appearance.
