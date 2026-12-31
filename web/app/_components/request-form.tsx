"use client";

import { useState, type SubmitEvent } from "react";
import { toast } from "sonner";
import { categories } from "@/lib/types";
import { addRequest } from "../actions";

const inputClass =
  "mt-1 w-full rounded-lg border border-foreground/20 bg-background px-3 py-2 text-sm font-normal";

export function RequestForm() {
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
    }
    setSaving(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-foreground/10 p-5 text-sm font-medium"
    >
      <h2 className="text-lg font-semibold">New request</h2>
      <label className="block">
        Title
        <input
          name="title"
          required
          minLength={3}
          maxLength={100}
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
          placeholder="Dubai"
          className={inputClass}
        />
      </label>
      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-lg bg-foreground px-4 py-2 text-background disabled:opacity-50"
      >
        {saving ? "Adding…" : "Add request"}
      </button>
    </form>
  );
}
