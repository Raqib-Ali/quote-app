import type { Request, Response } from "express";
import * as service from "../services/request.service";
import { idSchema, requestSchema } from "../schema/request.schema";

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

export const addQuote = (req: Request, res: Response) => {
  const id = req.params.id;
  res.json();
};
