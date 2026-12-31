import z from "zod";

export const categories = [
  "AC Repair",
  "Cleaning",
  "Painting",
  "Plumbing",
] as const;

export const requestSchema = z.object({
  title: z
    .string("Title is required")
    .trim()
    .min(3, "Title needs at least 3 characters")
    .max(100, "Title is too long"),
  category: z.enum(categories, "Choose a valid category"),
  budgetAed: z
    .number("Budget must be a number")
    .int("Use a whole number")
    .positive("Budget must be above 0")
    .max(1_000_000, "Budget is too high"),
  city: z
    .string("City is required")
    .trim()
    .min(2, "City is required")
    .max(50, "City is too long"),
});

export const quoteSchema = z.object({
  providerName: z
    .string("Provider name is required")
    .trim()
    .min(2, "Provider name is required"),
  amountAed: z
    .number("Amount must be a number")
    .int("Use a whole number")
    .positive("Amount must be above 0")
    .max(1_000_000, "Amount is too high"),
});

export const idSchema = z.coerce.number().int().positive().max(2147483647);

export type RequestInput = z.infer<typeof requestSchema>;
export type QuoteInput = z.infer<typeof quoteSchema>;
export type IdInput = z.infer<typeof idSchema>;
