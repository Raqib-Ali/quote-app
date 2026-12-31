"use client";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <main className="mx-auto max-w-md px-4 py-20 text-center">
      <h1 className="text-lg font-semibold">Could not load requests</h1>
      <p className="mt-1 text-sm">Check that the API is running.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 rounded-lg border border-foreground/20 px-4 py-2 text-sm font-medium"
      >
        Try again
      </button>
    </main>
  );
}
