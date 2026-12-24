"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Menu } from "glisse";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type NewCatalogEntry = { name: string; description: string };

type AddOption = {
  value: string;
  label: string;
  formTitle: string;
  icon: ReactNode;
  onAdd: (entry: NewCatalogEntry) => void;
};

export function CustomizationAddAction({ options }: { options: AddOption[] }) {
  const [selected, setSelected] = useState<AddOption | null>(null);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const description = String(form.get("description") ?? "").trim();
    if (!selected || !name) return;

    selected.onAdd({ name, description });
    event.currentTarget.reset();
    setOpen(false);
  }

  return (
    <>
      <Menu
        ref={menuRef}
        aria-label="Add"
        align="end"
        className="customization-add-menu"
        icon={
          <span aria-hidden="true" className="inline-flex items-center gap-1.5 font-medium">
            <Plus className="size-5 md:hidden" />
            <span className="hidden md:inline">Add</span>
          </span>
        }
        items={options.map((option) => ({
          label: option.label,
          icon: option.icon,
          onSelect: () => {
            setSelected(option);
            setOpen(true);
          },
        }))}
      />
      <Dialog open={open} onOpenChange={setOpen}>
        {selected ? (
          <DialogContent finalFocus={() => menuRef.current?.querySelector<HTMLButtonElement>(":scope > button") ?? null}>
            <DialogHeader>
              <DialogTitle>{selected.formTitle}</DialogTitle>
              <DialogDescription>Add a sample item to this preview.</DialogDescription>
            </DialogHeader>
            <form key={selected.value} className="grid gap-4" onSubmit={submit}>
              <label className="grid gap-1.5">
                <span className="font-medium">Name</span>
                <Input name="name" required pattern={String.raw`.*\S.*`} />
              </label>
              <label className="grid gap-1.5">
                <span className="font-medium">Description</span>
                <Textarea name="description" />
              </label>
              <DialogFooter>
                <DialogClose render={<Button type="button" variant="outline" className="rounded-full" />}>Cancel</DialogClose>
                <Button type="submit" className="rounded-full">{selected.formTitle}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        ) : null}
      </Dialog>
    </>
  );
}
