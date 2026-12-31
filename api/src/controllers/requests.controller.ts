import type { Request, Response } from "express";
import * as service from "../services/request.service.js";
import { idSchema, quoteSchema, requestSchema } from "../schema/request.schema.js";

export const list = async (req: Request, res: Response) => {
  const { category } = req.query;
  res.json(
    await service.listRequests(
      typeof category === "string" ? category : undefined,
    ),
  );
};

export const findById = async (req: Request, res: Response) => {
  const id = idSchema.parse(req.params.id);
  res.json(await service.findById(id));
};

export const create = async (req: Request, res: Response) => {
  const data = requestSchema.parse(req.body);
  res.status(201).json(await service.addRequest(data));
};

export const addQuote = async (req: Request, res: Response) => {
  const id = idSchema.parse(req.params.id);
  const data = quoteSchema.parse(req.body);
  const quote = await service.addQuote(id, data);
  if (!quote) {
    res.status(404).json({ message: "Request not found" });
    return;
  }
  res.status(201).json(quote);
};

export const remove = async (req: Request, res: Response) => {
  const id = idSchema.parse(req.params.id);
  if (!(await service.deleteRequest(id))) {
    res.status(404).json({ message: "Request not found" });
    return;
  }
  res.json({ message: "Request deleted" });
};

export const deleteQuote = async (req: Request, res: Response) => {
  const id = idSchema.parse(req.params.id);
  const quoteId = idSchema.parse(req.params.quoteId);
  if (!(await service.deleteQuote(id, quoteId))) {
    res.status(404).json({ message: "Quote not found" });
    return;
  }
  res.json({ message: "Quote deleted" });
};
