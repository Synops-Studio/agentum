"use client";

import { assetPath } from "@/lib/asset-path";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon, Plus, Search } from "lucide-react";
import { Composer } from "@/components/conversation/composer";
import { ContextActions } from "@/app/chatsimulation/context-actions";
import { ComposerTools } from "@/app/chatsimulation/composer-tools";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

const categories = ["Photography", "Illustration", "Design"] as const;
const filters = ["All", "My templates", ...categories] as const;
type Category = (typeof categories)[number];
type Filter = (typeof filters)[number];

export type UserTemplate = {
  id: string;
  name: string;
  prompt: string;
  category: Category;
  image?: string;
};

type Template = UserTemplate & { rows: number };

const templates: Template[] = [
  { id: "clean-product-studio", name: "Product photography", category: "Photography", rows: 35, image: assetPath("/studio-templates/clean-product-studio.jpg"), prompt: "A minimalist product photograph on a seamless studio backdrop, with soft directional lighting and subtle shadows." },
  { id: "underwater-discovery", name: "Underwater scene", category: "Photography", rows: 24, image: assetPath("/studio-templates/underwater-discovery.jpg"), prompt: "An underwater scene with dramatic rays of sunlight, deep blue water, and vibrant marine life." },
  { id: "natural-light-portrait", name: "Natural light portrait", category: "Photography", rows: 38, image: assetPath("/studio-templates/natural-light-portrait.jpg"), prompt: "A candid editorial portrait beside a window, with soft natural light and muted colors." },
  { id: "graphite-sketch", name: "Graphite sketch", category: "Illustration", rows: 27, image: assetPath("/studio-templates/graphite-sketch.jpg"), prompt: "A detailed graphite sketch on textured paper, with soft shading and visible pencil strokes." },
  { id: "playful-sticker-sheet", name: "Sticker sheet", category: "Design", rows: 30, image: assetPath("/studio-templates/playful-sticker-sheet.jpg"), prompt: "A playful set of colorful illustrated stickers with white outlines on a clean backdrop." },
  { id: "handwritten-journal", name: "Handwritten journal", category: "Design", rows: 26, image: assetPath("/studio-templates/handwritten-journal.jpg"), prompt: "A handwritten field journal spread on warm paper, with small illustrations and margin notes." },
  { id: "cel-shaded-anime", name: "Cel-shaded anime", category: "Illustration", rows: 30, image: assetPath("/studio-templates/cel-shaded-anime.jpg"), prompt: "A bold cel-shaded anime illustration with expressive characters, clean linework, and saturated color." },
  { id: "expressive-caricature", name: "Expressive caricature", category: "Illustration", rows: 30, image: assetPath("/studio-templates/expressive-caricature.jpg"), prompt: "A lively editorial caricature with playful proportions, bright color, and a clean studio background." },
];

export function ImageStudioWorkspace({ personal, onAdd }: { personal: UserTemplate[]; onAdd: (template: UserTemplate) => void }) {
  const [prompt, setPrompt] = useState("");
  const [selected, setSelected] = useState<Template | null>(null);
  const [preview, setPreview] = useState<{ template: Template | null; prompt: string } | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [adding, setAdding] = useState(false);
  const [detailsExpanded, setDetailsExpanded] = useState(false);
  const [referenceImage, setReferenceImage] = useState<File | null>(null);
  const [aspectRatio, setAspectRatio] = useState("Auto");
  const [referenceUrl, setReferenceUrl] = useState<string | null>(null);
  const [suggestedIndex, setSuggestedIndex] = useState<number | null>(null);
  useEffect(() => {
    if (!referenceImage) { setReferenceUrl(null); return; }
    const url = URL.createObjectURL(referenceImage);
    setReferenceUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [referenceImage]);
  const composerRef = useRef<HTMLDivElement>(null);
  const search = query.trim().toLowerCase();
  const owned = personal.map((item) => ({ ...item, rows: 26 }));
  const items = filter === "My templates" ? owned : [...owned, ...templates];
  const matches = items.filter((item) =>
    (filter === "All" || filter === "My templates" || filter === item.category) &&
    `${item.name} ${item.prompt}`.toLowerCase().includes(search),
  );

  return (
    <main className="relative flex h-[calc(100dvh-5rem)] min-h-0 flex-col overflow-hidden md:h-[calc(100dvh-2px)]">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto w-full max-w-[800px] px-3 pb-5 pt-5 md:px-8 md:pt-24 md:[@media(max-height:499px)]:pt-6">
          <PageHeader
            title={<h1 className="text-base font-semibold md:text-2xl md:tracking-tight">Image Studio</h1>}
            search={
              <InputGroup className="h-9 rounded-full border-border bg-popover/70">
                <InputGroupAddon className="ps-3"><Search aria-hidden="true" /></InputGroupAddon>
                <InputGroupInput type="search" aria-label="Search templates" placeholder="Search templates" value={query} onChange={(event) => setQuery(event.target.value)} />
              </InputGroup>
            }
            actions={<Button type="button" className="h-9 rounded-full px-3" onClick={() => setAdding(true)}>Add</Button>}
          />

          <div role="group" aria-label="Template categories" className="mt-4 flex gap-1 overflow-x-auto pb-1 md:mt-5">
            {filters.map((value) => (
              <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className="h-8 shrink-0 rounded-full px-2.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring aria-pressed:bg-selected aria-pressed:text-foreground sm:px-3 sm:text-sm">
                {value}
              </button>
            ))}
          </div>

          <section aria-label="Prompt templates" className="mt-3">
            {matches.length ? (
              <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-4">
                {matches.map((item) => (
                  <li key={item.id} className="min-h-0 min-w-0">
                    <button type="button" aria-label={item.name} onClick={() => setSelected(item)} className="group relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-muted text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                      {item.image ? <img src={item.image} alt="" className="size-full object-cover" /> : <span className="grid size-full place-items-center"><ImageIcon aria-hidden="true" className="size-8 text-muted-foreground" /></span>}
                      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                      <span className="absolute inset-x-0 bottom-0 truncate p-3 text-sm font-medium text-white">{item.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : <p role="status" className="py-8 text-center text-sm text-muted-foreground">{search ? "No matching templates." : "No personal templates yet. Select Add to create one."}</p>}
          </section>
        </div>
      </div>

      <div ref={composerRef} className="mx-auto w-full max-w-[44rem] shrink-0 px-4 pt-2">
        <Composer
          value={prompt}
          onChange={setPrompt}
          onSubmit={(event) => {
            event.preventDefault();
            if (prompt.trim()) setPreview({ template: selected, prompt: prompt.trim() });
          }}
          toolbarStart={<ContextActions />}
          toolbarEnd={<ComposerTools />}
        />
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        {selected ? (
          <DialogContent className="w-[calc(100%-1.5rem)] max-w-none gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-[min(960px,calc(100%-3rem))] [&_[data-slot=dialog-close]]:z-10 [&_[data-slot=dialog-close]]:bg-transparent">
            <div className="grid max-h-[88dvh] min-h-0 overflow-y-auto md:grid-cols-[minmax(0,3fr)_minmax(280px,2fr)] md:overflow-hidden">
              <div className="grid aspect-square min-w-0 place-items-center bg-surface-muted/40 p-5 md:p-7">
                <div className="aspect-square size-full overflow-hidden rounded-xl bg-surface-muted">{selected.image ? <img src={selected.image} alt={selected.name} className="size-full object-cover" /> : <div className="grid size-full place-items-center"><ImageIcon className="size-10 text-muted-foreground" /></div>}</div>
              </div>
              <div className="flex min-h-0 flex-col border-t border-border/60 md:max-h-[min(60vw,576px)] md:border-l md:border-t-0">
                <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-3 pt-6 sm:px-7">
                  <DialogHeader className="pr-10 text-left">
                    <DialogTitle className="text-xl font-semibold">{selected.name}</DialogTitle>
                    <DialogDescription className="sr-only">Template details and image options</DialogDescription>
                  </DialogHeader>
                  <div className="mt-4">
                    <p className={cn("text-sm leading-6 text-muted-foreground", !detailsExpanded && "line-clamp-6")}>{selected.prompt}</p>
                    {selected.prompt.length > 240 && <button type="button" aria-expanded={detailsExpanded} onClick={() => setDetailsExpanded((value) => !value)} className="mt-2 block w-full text-right text-xs font-medium hover:underline">{detailsExpanded ? "See less" : "See more"}</button>}
                  </div>
                  <label className="mt-7 flex items-center justify-between gap-3 text-sm">
                    <span className="text-muted-foreground">Aspect ratio</span>
                    <select aria-label="Aspect ratio" value={aspectRatio} onChange={(event) => setAspectRatio(event.target.value)} className="h-9 rounded-lg bg-transparent px-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring">
                      <option>Auto</option><option>Square</option><option>Portrait</option><option>Landscape</option>
                    </select>
                  </label>
                  <div className="mt-5">
                    <div className="mb-3 flex items-center justify-between"><span className="text-sm text-muted-foreground">Suggested images</span><span className="flex gap-1">
                      <button type="button" aria-label="Previous image" onClick={() => setSuggestedIndex((current) => Math.max((current ?? 0) - 1, 0))} disabled={suggestedIndex === null || suggestedIndex === 0} className="grid size-7 place-items-center text-muted-foreground disabled:opacity-30"><ChevronLeft className="size-4" /></button>
                      <button type="button" aria-label="Next image" onClick={() => setSuggestedIndex((current) => Math.min((current ?? -1) + 1, 1))} disabled={suggestedIndex === 1} className="grid size-7 place-items-center text-muted-foreground disabled:opacity-30"><ChevronRight className="size-4" /></button>
                    </span></div>
                    <div className="flex gap-2">
                      <label className="grid size-16 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-xl border border-border text-muted-foreground hover:bg-muted focus-within:outline-2 focus-within:outline-ring" title="Upload photo">
                        {referenceUrl ? <img src={referenceUrl} alt="" className="size-full object-cover" /> : <Plus className="size-5" />}
                        <input type="file" accept="image/*" aria-label="Upload photo" className="sr-only" onChange={(event) => { setReferenceImage(event.target.files?.[0] ?? null); setSuggestedIndex(null); }} />
                      </label>
                      {templates.filter((item) => item.id !== selected.id).slice(0, 2).map((item, index) => <button key={item.id} type="button" aria-label={`Select ${item.name} as reference`} aria-pressed={suggestedIndex === index} onClick={() => { setSuggestedIndex(index); setReferenceImage(null); }} className="size-16 shrink-0 overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-ring aria-pressed:ring-2 aria-pressed:ring-foreground aria-pressed:ring-offset-2 aria-pressed:ring-offset-background"><img src={item.image} alt="" className="size-full object-cover" /></button>)}
                    </div>
                  </div>
                </div>
                <div className="flex justify-end px-5 pb-5 pt-3 sm:px-7">
                  <Button type="button" className="rounded-full px-5" onClick={() => { setPrompt(selected.prompt); setSelected(null); composerRef.current?.querySelector("textarea")?.focus({ preventScroll: true }); }}>Try it</Button>
                </div>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>

      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add template</DialogTitle>
            <DialogDescription>Save a reusable prompt in My templates.</DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const name = String(data.get("name") ?? "").trim();
            const text = String(data.get("prompt") ?? "").trim();
            const category = categories.find((value) => value === data.get("category"));
            if (!name || !text || !category) return;
            const cover = data.get("cover");
            const image = cover instanceof File && cover.size && cover.type.startsWith("image/") ? URL.createObjectURL(cover) : undefined;
            onAdd({ id: crypto.randomUUID(), name, prompt: text, category, image });
            setFilter("My templates");
            setQuery("");
            setAdding(false);
          }}>
            <label className="block space-y-1.5 text-sm"><span>Template name</span><Input name="name" required maxLength={100} /></label>
            <label className="block space-y-1.5 text-sm"><span>Prompt</span><textarea name="prompt" required maxLength={2000} className="block min-h-24 w-full rounded-lg border border-border bg-background p-2 text-sm focus-visible:outline-2 focus-visible:outline-ring" /></label>
            <label className="block space-y-1.5 text-sm"><span>Category</span><select name="category" className="block h-9 w-full rounded-lg border border-border bg-background px-2 text-sm">{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
            <label className="block space-y-1.5 text-sm"><span>Cover image (optional)</span><Input type="file" name="cover" accept="image/*" /></label>
            <DialogFooter><Button type="submit">Add</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={preview !== null} onOpenChange={(open) => { if (!open) setPreview(null); }}>
        {preview ? (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{preview.template?.name ?? "Prompt preview"}</DialogTitle>
              <DialogDescription className="line-clamp-4">{preview.prompt}</DialogDescription>
            </DialogHeader>
            {preview.template?.image ? <img src={preview.template.image} alt={preview.template.name} className="mx-auto max-h-[50dvh] w-full rounded-xl object-contain" /> : null}
          </DialogContent>
        ) : null}
      </Dialog>
    </main>
  );
}
