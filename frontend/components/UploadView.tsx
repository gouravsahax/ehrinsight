"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";

export default function UploadView() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading || !user) return null;

  if (user.role !== "admin") {
    return (
      <main className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-6 py-16">
        <p className="rounded-sm border border-neutral-800 bg-neutral-950 px-4 py-2 font-mono text-xs uppercase tracking-wider text-neutral-300">
          Must be admin
        </p>
      </main>
    );
  }

  return <main className="mx-auto w-full max-w-5xl flex-1 px-6" />;
}
