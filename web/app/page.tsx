import { Suspense } from "react";
import { api } from "@/lib/api";
import type { ServiceRequest } from "@/lib/types";
import { CategoryFilter } from "./_components/category-filter";
import { FormDrawer } from "./_components/form-drawer";
import { RequestForm } from "./_components/request-form";
import {
  EmptyState,
  ListSkeleton,
  RequestList,
} from "./_components/request-list";

type SearchParams = PageProps<"/">["searchParams"];

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pt-6 pb-24 md:py-10">
      <h1 className="mb-6 text-xl font-bold md:mb-8 md:text-2xl">
        Service requests
      </h1>
      <div className="grid items-start gap-6 md:gap-8 md:grid-cols-[20rem_1fr]">
        {/* Inline on larger screens, in a drawer on phones */}
        <div className="hidden md:block">
          <RequestForm />
        </div>
        <FormDrawer />
        <section className="min-w-0">
          <Suspense fallback={<ListSkeleton />}>
            <Requests searchParams={searchParams} />
          </Suspense>
        </section>
      </div>
    </main>
  );
}

async function Requests({ searchParams }: { searchParams: SearchParams }) {
  const { category } = await searchParams;
  const selected = typeof category === "string" ? category : "";
  const query = selected
    ? `?${new URLSearchParams({ category: selected })}`
    : "";
  // A failed load is handled by error.tsx
  const requests = await api<ServiceRequest[]>(`/api/requests${query}`);

  return (
    <>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold">Requests</h2>
        <CategoryFilter category={selected} />
      </div>
      {requests.length === 0 ? (
        <EmptyState category={selected} />
      ) : (
        <RequestList requests={requests} />
      )}
    </>
  );
}
