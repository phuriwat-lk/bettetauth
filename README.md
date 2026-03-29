This is a clean [Next.js](https://nextjs.org) starter prepared for studying [`better-auth`](https://www.better-auth.com/) with `shadcn/ui`, Prisma, and PostgreSQL.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Better Auth
- Prisma
- PostgreSQL
- pnpm
- ESLint

## Getting Started

Install dependencies and start the development server:

```bash
Copy-Item .env.example .env
pnpm prisma generate
pnpm prisma migrate dev --name init
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Suggested next steps

1. Set `DATABASE_URL`, `BETTER_AUTH_SECRET`, and app URLs in `.env`
2. Run `pnpm prisma generate`
3. Run `pnpm prisma migrate dev --name init`
4. Build sign-in and protected page flows with Better Auth

## Notes

- The default `create-next-app` landing page was simplified to keep the project easier to study.
- Better Auth core tables were added to `prisma/schema.prisma` using the documented core schema.
