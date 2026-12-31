import Link from "next/link";
import type { ServiceRequest } from "@/lib/types";

const money = new Intl.NumberFormat("en-AE", {
  style: "currency",
  currency: "AED",
  maximumFractionDigits: 0,
});
const date = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "Asia/Dubai",
});

export function RequestList({ requests }: { requests: ServiceRequest[] }) {
  return (
    <ul className="space-y-3">
      {requests.map((request) => {
        const quotes = request._count?.quotes ?? 0;
        return (
          <li
            key={request.id}
            className="rounded-xl border border-foreground/10 p-4"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="min-w-0 font-medium break-words">
                {request.title}
              </h3>
              <span className="shrink-0 font-semibold">
                {money.format(request.budgetAed)}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-foreground/60">
              <span className="rounded-full bg-foreground/10 px-2 py-0.5 text-xs font-medium text-foreground">
                {request.category}
              </span>
              <span>{request.city}</span>
              <time dateTime={request.createdAt}>
                {date.format(new Date(request.createdAt))}
              </time>
              <span className="ml-auto">
                {quotes} {quotes === 1 ? "quote" : "quotes"}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}


export function ListSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading requests</span>
      <ul aria-hidden className="space-y-3">
        {[0, 1, 2, 3].map((i) => (
          <li
            key={i}
            className="animate-pulse rounded-xl border border-foreground/10 p-4"
          >
            <div className="flex justify-between gap-4">
              <div className="h-5 w-1/2 rounded bg-foreground/10" />
              <div className="h-5 w-20 rounded bg-foreground/10" />
            </div>
            <div className="mt-3 flex gap-3">
              <div className="h-4 w-20 rounded-full bg-foreground/10" />
              <div className="h-4 w-16 rounded bg-foreground/10" />
              <div className="h-4 w-24 rounded bg-foreground/10" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function EmptyState({ category }: { category: string }) {
  return (
    <div className="rounded-xl border border-dashed border-foreground/20 px-4 py-12 text-center">
      <p className="font-medium">
        {category ? `No ${category} requests` : "No requests yet"}
      </p>
      <p className="mt-1 text-sm text-foreground/60">
        {category
          ? "Try another category or show everything."
          : "Add your first request to get started."}
      </p>
      {category && (
        <Link
          href="/"
          className="mt-2 inline-flex min-h-11 items-center text-sm font-medium underline"
        >
          Show all requests
        </Link>
      )}
    </div>
  );
}
