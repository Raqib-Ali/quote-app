import express from "express";
import { requestRouter } from "./routes/requests.routes";
// import { quoteRouter } from "./routes/quotes.routes";

export const app = express();

app.use(express.json());

app.use("/api/requests", requestRouter);
// app.use("/api/quotes", quoteRouter);
