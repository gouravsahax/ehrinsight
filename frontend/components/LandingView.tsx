"use client";

import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";

export default function LandingView() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <main className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-6 py-16">
        <p className="text-xs text-neutral-500">Loading...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-100">
          EHR Insight
        </h1>
        <p className="mt-2 max-w-md text-sm text-neutral-400">
          Secure clinical validation and EHR analysis.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link
            href="/login"
            className="rounded-sm bg-neutral-100 px-4 py-2 text-xs font-medium text-neutral-950 transition-colors hover:bg-white"
          >
            User Login
          </Link>
          <Link
            href="/admin"
            className="rounded-sm border border-neutral-800 px-4 py-2 text-xs text-neutral-200 transition-colors hover:border-neutral-600"
          >
            Admin Login
          </Link>
          <Link
            href="/register"
            className="rounded-sm border border-neutral-800 px-4 py-2 text-xs text-neutral-200 transition-colors hover:border-neutral-600"
          >
            Register
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-14">
      <section className="max-w-xl">
        <h1 className="text-4xl font-medium tracking-[-0.03em] text-neutral-100 sm:text-5xl">
          EHR Insight
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-neutral-400">
          Query clinical records or upload new EHR datasets.
        </p>
      </section>

      <section className="mt-10 grid gap-4 border-t border-neutral-800/80 pt-8 sm:grid-cols-2">
        <Link
          href="/query"
          className="group flex flex-col justify-between rounded-sm border border-neutral-700/80 bg-neutral-900/50 p-6 transition-colors hover:border-neutral-500 hover:bg-neutral-900"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-neutral-500">01</span>
            <span className="font-mono text-xs text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-neutral-100">
              &rarr;
            </span>
          </div>
          <div className="mt-8">
            <h2 className="text-base font-medium text-neutral-100">Query</h2>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              Search and validate clinical records.
            </p>
          </div>
        </Link>

        <Link
          href="/upload"
          className="group flex flex-col justify-between rounded-sm border border-neutral-800 bg-neutral-950/60 p-6 transition-colors hover:border-neutral-600 hover:bg-neutral-900/60"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-neutral-500">02</span>
            <span className="font-mono text-xs text-neutral-500 transition-transform group-hover:translate-x-1 group-hover:text-neutral-200">
              &rarr;
            </span>
          </div>
          <div className="mt-8">
            <h2 className="text-base font-medium text-neutral-100">Upload</h2>
            <p className="mt-1 text-xs leading-relaxed text-neutral-400">
              Ingest new EHR CSV datasets.
            </p>
          </div>
        </Link>
      </section>
    </main>
  );
}
