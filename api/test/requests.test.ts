import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { app } from "../src/app.js";

// The database is faked, so the tests run without Postgres
const prisma = vi.hoisted(() => ({
  request: { create: vi.fn(), findUnique: vi.fn() },
  quote: { create: vi.fn() },
}));
vi.mock("../lib/prisma.js", () => ({ prisma }));

const valid = {
  title: "Fix leaking tap",
  category: "Plumbing",
  budgetAed: 250,
  city: "Dubai",
};

describe("requests API", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("creates a request with trimmed text", async () => {
    prisma.request.create.mockResolvedValue({ id: 1, ...valid });

    const res = await request(app)
      .post("/api/requests")
      .send({ ...valid, city: "  Dubai  " });

    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 1, ...valid });
    expect(prisma.request.create).toHaveBeenCalledWith({ data: valid });
  });

  it("rejects invalid input without saving it", async () => {
    const res = await request(app)
      .post("/api/requests")
      .send({ ...valid, budgetAed: -5 });

    expect(res.status).toBe(400);
    expect(res.body.errors.budgetAed).toEqual(["Budget must be above 0"]);
    expect(prisma.request.create).not.toHaveBeenCalled();
  });

  it("returns 404 for a quote on a missing request", async () => {
    prisma.request.findUnique.mockResolvedValue(null);

    const res = await request(app)
      .post("/api/requests/99/quotes")
      .send({ providerName: "Ace Plumbers", amountAed: 200 });

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: "Request not found" });
    expect(prisma.quote.create).not.toHaveBeenCalled();
  });
});
