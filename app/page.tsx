export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-zinc-950 text-zinc-50">
      <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-10 px-6 py-20 sm:px-10">
        <div className="space-y-5">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-emerald-300">
            Better Auth Study Sandbox
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Clean Next.js starter for exploring authentication flows.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
            This project is intentionally minimal so we can focus on wiring up
            <span className="font-semibold text-white"> better-auth</span>,
            providers, sessions, and protected routes without extra template
            noise.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold text-white">Current stack</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-300">
              Next.js App Router, TypeScript, Tailwind CSS, ESLint, and pnpm.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold text-white">Suggested next</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-300">
              Install better-auth, add a database adapter, then create sign-in
              and session routes.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold text-white">Main entry</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-300">
              Start by editing <code>app/page.tsx</code> and adding auth files
              as we go.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
