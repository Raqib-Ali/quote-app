"use client";

import { useState, type SubmitEvent } from "react";
import { toast } from "sonner";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { addQuote } from "../actions";
import { inputClass } from "./request-form";

export function QuoteDrawer({
  requestId,
  title,
}: {
  requestId: number;
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setSaving(true);
    const error = await addQuote(requestId, formData);
    if (error) {
      toast.error(error);
    } else {
      toast.success("Quote added.");
      setOpen(false);
    }
    setSaving(false);
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger className="min-h-11 w-full rounded-lg border border-foreground/20 px-4 text-sm font-medium sm:w-auto">
        Add quote
      </DrawerTrigger>
      <DrawerContent aria-describedby={undefined} className="mx-auto max-w-md">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 overflow-y-auto p-4 text-sm font-medium"
        >
          <DrawerTitle className="text-lg break-words">
            Quote for {title}
          </DrawerTitle>
          <label className="block">
            Provider name
            <input
              name="providerName"
              required
              minLength={2}
              autoComplete="organization"
              className={inputClass}
            />
          </label>
          <label className="block">
            Amount (AED)
            <input
              name="amountAed"
              type="number"
              inputMode="numeric"
              required
              min={1}
              max={1_000_000}
              className={inputClass}
            />
          </label>
          <button
            type="submit"
            disabled={saving}
            className="min-h-11 w-full rounded-lg bg-foreground px-4 py-2 text-base text-background disabled:opacity-50 md:text-sm"
          >
            {saving ? "Adding…" : "Add quote"}
          </button>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
