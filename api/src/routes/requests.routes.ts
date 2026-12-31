import { Router } from "express";
import * as controller from "../controllers/requests.controller";

export const requestRouter = Router();

requestRouter.get("/", controller.list);
requestRouter.post("/", controller.create);
requestRouter.get("/:id", controller.findById);
requestRouter.get("/:id/quotes", controller.findById);
