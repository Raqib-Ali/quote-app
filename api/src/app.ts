import express from "express";
import { requestRouter } from "./routes/requests.routes";
import { handleError } from "./middlewares/error.middleware";

export const app = express();

app.use(express.json());

app.use("/api/requests", requestRouter);

app.use(handleError);
