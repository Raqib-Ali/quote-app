import { prisma } from "../../lib/prisma";
import { RequestInput, IdInput } from "../schema/request.schema";

export const listRequests = async (category: string | undefined) => {
  const requests = await prisma.request.findMany({
    where: category ? { category } : {},
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { quotes: true } } },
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

export const addRequest = async (data: RequestInput) => {
  const result = await prisma.request.create({ data });
  return result;
};


