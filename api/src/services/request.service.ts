import { prisma } from "../../lib/prisma.js";
import { RequestInput, QuoteInput, IdInput } from "../schema/request.schema.js";

export const listRequests = async (category: string | undefined) => {
  const requests = await prisma.request.findMany({
    where: category ? { category } : {},
    orderBy: { createdAt: "desc" },
    // Cheapest quote first
    include: { quotes: { orderBy: { amountAed: "asc" } } },
  });

  return requests;
};

export const findById = async (id: IdInput) => {
  const request = await prisma.request.findUnique({
    where: { id },
  });
  if (!request) throw new Error("Request not found");
  return request;
};

export const addQuote = async (requestId: IdInput, data: QuoteInput) => {
  const request = await prisma.request.findUnique({ where: { id: requestId } });
  if (!request) return null;
  return prisma.quote.create({ data: { ...data, requestId } });
};

// Matching on both ids stops a quote being deleted through another request
export const deleteQuote = async (requestId: IdInput, quoteId: IdInput) => {
  const { count } = await prisma.quote.deleteMany({
    where: { id: quoteId, requestId },
  });
  return count > 0;
};

// Quotes go first because they reference the request; both succeed or neither
export const deleteRequest = async (id: IdInput) => {
  const [, { count }] = await prisma.$transaction([
    prisma.quote.deleteMany({ where: { requestId: id } }),
    prisma.request.deleteMany({ where: { id } }),
  ]);
  return count > 0;
};

export const addRequest = async (data: RequestInput) => {
  const result = await prisma.request.create({ data });
  return result;
};


