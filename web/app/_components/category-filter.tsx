"use client";

import { useRouter } from "next/navigation";
import { categories } from "@/lib/types";

export function CategoryFilter({ category }: { category: string }) {
  const router = useRouter();

  return (
    <select
      // Remount when the URL changes, e.g. on back or "Show all requests"
      key={category}
      aria-label="Filter by category"
      defaultValue={category}
      onChange={(event) => {
        const value = event.target.value;
        router.replace(
          value ? `/?${new URLSearchParams({ category: value })}` : "/",
        );
      }}
      className="rounded-lg border border-foreground/20 bg-background min-h-11 w-full px-3 py-2 text-base sm:w-auto md:text-sm"
    >
      <option value="">All categories</option>
      {categories.map((name) => (
        <option key={name}>{name}</option>
      ))}
    </select>
  );
}
