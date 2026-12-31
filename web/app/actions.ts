"use server";

import { refresh } from "next/cache";
import { api, ApiError } from "@/lib/api";

// The API validates the data, so this only forwards it.
// Returns the error message, or null when the request was saved.
export async function addRequest(formData: FormData) {
  try {
    await api("/api/requests", {
      method: "POST",
      body: JSON.stringify({
        ...Object.fromEntries(formData),
        budgetAed: Number(formData.get("budgetAed")),
      }),
    });
  } catch (error) {
    console.error(error);
    if (!(error instanceof ApiError)) return "Something went wrong";
    // Prefer the specific field message over the general one
    return Object.values(error.fieldErrors).flat()[0] ?? error.message;
  }

  refresh();
  return null;
}
