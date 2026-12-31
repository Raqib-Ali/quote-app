// Keep in sync with api/src/schema/request.schema.ts
export const categories = [
  "AC Repair",
  "Cleaning",
  "Painting",
  "Plumbing",
] as const;

export type ServiceRequest = {
  id: number;
  title: string;
  category: string;
  budgetAed: number;
  city: string;
  createdAt: string;
  _count?: { quotes: number };
};
