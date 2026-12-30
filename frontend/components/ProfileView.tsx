"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";

export default function ProfileView() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  function handleLogout() {
    logout();
    router.push("/");
  }

  if (loading || !user) return null;

  const joined = new Date(user.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-14">
      <div className="flex items-end justify-between border-b border-neutral-800/80 pb-6">
        <div>
          <h1 className="text-3xl font-medium tracking-[-0.03em] text-neutral-100">
            Profile
          </h1>
          <p className="mt-1.5 text-xs text-neutral-400">
            Account details for your workspace session.
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="cursor-pointer rounded-sm border border-neutral-800 px-3.5 py-1.5 text-xs text-neutral-300 transition-colors hover:border-neutral-600 hover:text-neutral-100"
        >
          Logout
        </button>
      </div>

      <div className="mt-8 max-w-2xl overflow-hidden rounded-sm border border-neutral-800 bg-neutral-950/60">
        <dl className="divide-y divide-neutral-800/80">
          <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-3 sm:items-center sm:gap-4">
            <dt className="text-xs text-neutral-500">Email</dt>
            <dd className="text-sm text-neutral-100 sm:col-span-2">
              {user.email}
            </dd>
          </div>

          <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-3 sm:items-center sm:gap-4">
            <dt className="text-xs text-neutral-500">Role</dt>
            <dd className="sm:col-span-2">
              <span className="inline-block rounded-sm border border-neutral-700/80 bg-neutral-900 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-neutral-200">
                {user.role}
              </span>
            </dd>
          </div>

          <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-3 sm:items-center sm:gap-4">
            <dt className="text-xs text-neutral-500">Joined</dt>
            <dd className="text-sm text-neutral-200 sm:col-span-2">{joined}</dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
