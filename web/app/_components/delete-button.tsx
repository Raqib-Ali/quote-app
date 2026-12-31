"use client";

import { Trash2Icon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function DeleteButton({
  action,
  label,
  confirmText,
  successText,
}: {
  // Returns the error message, or null on success
  action: () => Promise<string | null>;
  label: string;
  confirmText: string;
  successText: string;
}) {
  const [deleting, setDeleting] = useState(false);

  async function handleClick() {
    // Deleting cannot be undone, so ask first
    if (!window.confirm(confirmText)) return;
    setDeleting(true);
    const error = await action();
    if (error) toast.error(error);
    else toast.success(successText);
    setDeleting(false);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={deleting}
      aria-label={label}
      className="flex size-11 shrink-0 items-center justify-center rounded-lg text-red-600 hover:bg-red-500/10 disabled:opacity-50"
    >
      <Trash2Icon className="size-4" />
    </button>
  );
}
