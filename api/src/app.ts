import express from "express";
import { requestRouter } from "./routes/requests.routes.js";
import { handleError } from "./middlewares/error.middleware.js";

export const app = express();

app.use(express.json());

app.use("/api/requests", requestRouter);

app.use(handleError);

export default app;
