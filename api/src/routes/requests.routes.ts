import { Router } from "express";
import * as controller from "../controllers/requests.controller.js";

export const requestRouter = Router();

requestRouter.get("/", controller.list);
requestRouter.post("/", controller.create);
requestRouter.get("/:id", controller.findById);
requestRouter.delete("/:id", controller.remove);
requestRouter.get("/:id/quotes", controller.findById);
requestRouter.post("/:id/quotes", controller.addQuote);
requestRouter.delete("/:id/quotes/:quoteId", controller.deleteQuote);
