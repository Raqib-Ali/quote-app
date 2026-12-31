import type { ErrorRequestHandler } from "express";
import { z, ZodError } from "zod";

export const handleError: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    const { formErrors, fieldErrors } = z.flattenError(err);
    res
      .status(400)
      .json({ message: formErrors[0] ?? "Invalid input", errors: fieldErrors });
    return;
  }
  if (err.status === 400) {
    res.status(400).json({ message: "Invalid JSON" });
    return;
  }
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
};
