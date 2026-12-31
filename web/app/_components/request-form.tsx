"use client";

import { useState, type SubmitEvent } from "react";
import { toast } from "sonner";
import { categories } from "@/lib/types";
import { addRequest } from "../actions";

// 16px text on phones stops iOS zooming in on focus
export const inputClass =
  "mt-1 min-h-11 w-full rounded-lg border border-foreground/20 bg-background px-3 py-2 text-base font-normal md:text-sm";

export function RequestForm({ onSaved }: { onSaved?: () => void }) {
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSaving(true);
    const error = await addRequest(new FormData(form));
    if (error) {
      // The form is not reset, so nothing typed is lost
      toast.error(error);
    } else {
      form.reset();
      toast.success("Request added.");
      onSaved?.();
    }
    setSaving(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-foreground/10 p-4 text-sm md:p-5 font-medium"
    >
      <h2 className="text-lg font-semibold">New request</h2>
      <label className="block">
        Title
        <input
          name="title"
          required
          minLength={3}
          maxLength={100}
          enterKeyHint="next"
          placeholder="Fix leaking kitchen tap"
          className={inputClass}
        />
      </label>
      <label className="block">
        Category
        <select name="category" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select a category
          </option>
          {categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </label>
      <label className="block">
        Budget (AED)
        <input
          name="budgetAed"
          type="number"
          inputMode="numeric"
          enterKeyHint="next"
          required
          min={1}
          max={1_000_000}
          placeholder="250"
          className={inputClass}
        />
      </label>
      <label className="block">
        City
        <input
          name="city"
          required
          minLength={2}
          maxLength={50}
          autoComplete="address-level2"
          enterKeyHint="send"
          placeholder="Dubai"
          className={inputClass}
        />
      </label>
      <button
        type="submit"
        disabled={saving}
        className="min-h-11 w-full rounded-lg bg-foreground px-4 py-2 text-base md:text-sm text-background disabled:opacity-50"
      >
        {saving ? "Adding…" : "Add request"}
      </button>
    </form>
  );
}
