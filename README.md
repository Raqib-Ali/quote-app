# Quote App

Post a service request (AC repair, cleaning, painting or plumbing), collect quotes from providers and compare them, cheapest first.

- `web`: Next.js 16, React 19, Tailwind CSS
- `api`: Express 5, Prisma 7, PostgreSQL, Zod

The app has no login. Anyone who can reach it can add and delete data.

## Run it locally

You need Node.js 22.12+ or 24+ and a PostgreSQL database.

### 1. API

```bash
cd api
npm install
cp .env.example .env   # then set DATABASE_URL
npm run db:deploy      # creates the tables
npm run dev            # http://localhost:5000
```

### 2. Web

In a second terminal:

```bash
cd web
npm install
cp .env.example .env.local
npm run dev            # http://localhost:3000
```

## Tests

```bash
cd api
npm test
```

Three API tests, in `api/test`. The database is faked, so Postgres does not need to be running. They check that:

- a valid request is saved, with extra spaces trimmed
- invalid input is rejected and nothing is saved
- a quote for a missing request returns 404

## API endpoints

| Method | Path | Does |
| --- | --- | --- |
| GET | `/api/requests?category=Plumbing` | List requests with their quotes. `category` is optional |
| POST | `/api/requests` | Add a request: `title`, `category`, `budgetAed`, `city` |
| GET | `/api/requests/:id` | Get one request, without its quotes |
| DELETE | `/api/requests/:id` | Delete a request and its quotes |
| POST | `/api/requests/:id/quotes` | Add a quote: `providerName`, `amountAed` |
| DELETE | `/api/requests/:id/quotes/:quoteId` | Delete a quote |

## Deploying

See [DEPLOY.md](DEPLOY.md).
