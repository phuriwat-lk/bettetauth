import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(78,201,176,0.14),_transparent_30%),linear-gradient(180deg,_#09090b_0%,_#111827_100%)] text-zinc-50">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-10 px-6 py-16 sm:px-10">
        <div className="max-w-3xl space-y-5">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-emerald-300">
            Better Auth + Prisma
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Clean auth starter with shadcn/ui, PostgreSQL, and Prisma.
          </h1>
          <p className="text-base leading-7 text-zinc-300 sm:text-lg">
            The project is now prepared for a database-backed Better Auth setup.
            Add your PostgreSQL connection string, run the Prisma commands, and
            start building the sign-in flow.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="https://www.better-auth.com/docs/installation" target="_blank" rel="noreferrer">
                Better Auth Docs
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="https://ui.shadcn.com/docs/installation/next" target="_blank" rel="noreferrer">
                shadcn/ui Docs
              </a>
            </Button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="border-white/10 bg-white/5 backdrop-blur">
            <CardHeader>
              <CardTitle>What is ready</CardTitle>
              <CardDescription className="text-zinc-300">
                Core dependencies and starter files are in place for the auth stack.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-zinc-200">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="font-medium text-white">Installed</p>
                  <p className="mt-2 leading-6 text-zinc-300">
                    better-auth, Prisma, Prisma Client, shadcn/ui, Tailwind CSS.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="font-medium text-white">Scaffolded</p>
                  <p className="mt-2 leading-6 text-zinc-300">
                    Auth route, auth client, Prisma singleton, env example, and starter schema.
                  </p>
                </div>
              </div>
              <Separator className="bg-white/10" />
              <div className="space-y-2">
                <p className="font-medium text-white">Next commands</p>
                <code className="block rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs text-emerald-200">
                  pnpm prisma generate
                  <br />
                  pnpm prisma migrate dev --name init
                  <br />
                  pnpm dev
                </code>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 backdrop-blur">
            <CardHeader>
              <CardTitle>Before first run</CardTitle>
              <CardDescription className="text-zinc-300">
                Set these values in <code>.env</code> or <code>.env.local</code>.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-zinc-300">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p>
                  <span className="font-medium text-white">DATABASE_URL</span>
                  {" "}PostgreSQL connection string for Prisma.
                </p>
                <p>
                  <span className="font-medium text-white">BETTER_AUTH_SECRET</span>
                  {" "}Random secret used to sign auth data.
                </p>
                <p>
                  <span className="font-medium text-white">BETTER_AUTH_URL</span>
                  {" "}Usually <code>http://localhost:3000</code> for local dev.
                </p>
              </div>
              <p>
                When you want, the next step I can do is generate the first sign-in and sign-up pages with shadcn form components.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
