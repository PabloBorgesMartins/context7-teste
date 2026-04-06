import { headers } from "next/headers";
import { auth } from "../lib/auth";
import { AuthControls } from "../components/AuthControls";

export default async function HomePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  const userLabel = session?.user.name ?? session?.user.email ?? "Usuário";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-700/80 bg-slate-950/80 p-10 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
        <div className="space-y-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400/80">Demo Next.js + Better Auth</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Hello World</h1>
          <p className="mx-auto max-w-xl text-base leading-7 text-slate-300">
            {session
              ? `Logado como ${userLabel}`
              : "Você não está logado. Clique no botão para entrar com GitHub."}
          </p>
        </div>
        <AuthControls isSignedIn={Boolean(session)} />
      </div>
    </main>
  );
}
