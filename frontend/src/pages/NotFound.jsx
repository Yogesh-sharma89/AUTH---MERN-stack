import { Link } from "react-router";
import { ArrowLeft, Home, Search } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-emerald-950 via-black to-emerald-950 px-6">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/20 blur-[140px]" />

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[42px_42px]" />

      <section className="relative z-10 w-full max-w-2xl rounded-3xl border border-emerald-500/20 bg-white/5 p-10 text-center backdrop-blur-xl">
        {/* Badge */}
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-500/30">
          <Search className="h-10 w-10 text-emerald-400" />
        </div>

        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-sm font-medium text-emerald-300">
          Error 404
        </span>

        <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-white">
          Page Not Found
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-gray-400">
          The page you're looking for doesn't exist, may have been moved,
          or the URL is incorrect.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-black transition-all duration-300 hover:bg-emerald-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.45)]"
          >
            <Home size={18} />
            Go to Dashboard
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-emerald-500/40 hover:bg-white/10"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-gray-500">
          Lost? Head back to your dashboard and continue where you left off.
        </div>
      </section>
    </main>
  );
}