"use server";

import { refresh } from "next/cache";
import { api, ApiError } from "@/lib/api";

// The API validates the data, so these only forward it.
// They return the error message, or null on success.
export async function addRequest(formData: FormData) {
  return send("POST", "/api/requests", {
    ...Object.fromEntries(formData),
    budgetAed: Number(formData.get("budgetAed")),
  });
}

export async function addQuote(requestId: number, formData: FormData) {
  return send("POST", `/api/requests/${requestId}/quotes`, {
    ...Object.fromEntries(formData),
    amountAed: Number(formData.get("amountAed")),
  });
}

export async function deleteRequest(requestId: number) {
  return send("DELETE", `/api/requests/${requestId}`);
}

export async function deleteQuote(requestId: number, quoteId: number) {
  return send("DELETE", `/api/requests/${requestId}/quotes/${quoteId}`);
}

async function send(method: string, path: string, body?: object) {
  try {
    await api(path, { method, body: JSON.stringify(body) });
  } catch (error) {
    console.error(error);
    if (!(error instanceof ApiError)) return "Something went wrong";
    // Prefer the specific field message over the general one
    return Object.values(error.fieldErrors).flat()[0] ?? error.message;
  }

  refresh();
  return null;
}
