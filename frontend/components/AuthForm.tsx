"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { API_URL, clearToken, setToken } from "@/lib/auth";

type AuthMode = "login" | "admin" | "register";

const COPY: Record<
  AuthMode,
  { title: string; subtitle: string; button: string; footerText: string; footerLink: string; footerHref: string }
> = {
  login: {
    title: "User Login",
    subtitle: "Sign in to access your EHR Insight account.",
    button: "Sign in",
    footerText: "New here?",
    footerLink: "Create account",
    footerHref: "/register",
  },
  admin: {
    title: "Admin Login",
    subtitle: "Sign in with an administrator account.",
    button: "Sign in as admin",
    footerText: "Regular user?",
    footerLink: "User login",
    footerHref: "/login",
  },
  register: {
    title: "Create Account",
    subtitle: "Register a standard user account.",
    button: "Register",
    footerText: "Already have an account?",
    footerLink: "Sign in",
    footerHref: "/login",
  },
};

const TABS: { mode: AuthMode; label: string; href: string }[] = [
  { mode: "login", label: "User", href: "/login" },
  { mode: "admin", label: "Admin", href: "/admin" },
  { mode: "register", label: "Register", href: "/register" },
];

export default function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const { user, loading: authLoading, refreshUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const copy = COPY[mode];

  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/");
    }
  }, [authLoading, user, router]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (mode === "register") {
        const res = await fetch(`${API_URL}/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.detail ?? "Registration failed");
        }
        setSuccess(`Account created for ${data.email}. You can sign in now.`);
        setPassword("");
        return;
      }

      const body = new URLSearchParams({ username: email, password });
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.detail ?? "Invalid email or password");
      }

      if (mode === "admin") {
        const check = await fetch(`${API_URL}/auth/admin-check`, {
          headers: { Authorization: `Bearer ${data.access_token}` },
        });
        const checkData = await check.json().catch(() => ({}));
        if (!check.ok) {
          clearToken();
          throw new Error(checkData.detail ?? "Admin access required");
        }
      }

      setToken(data.access_token);
      await refreshUser();
      router.replace("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-sm rounded-sm border border-neutral-800 bg-neutral-950 p-6">
      <div className="mb-6 grid grid-cols-3 gap-1 rounded-sm bg-neutral-900 p-1">
        {TABS.map((tab) => (
          <Link
            key={tab.mode}
            href={tab.href}
            className={`rounded-sm py-1.5 text-center text-xs font-medium transition-colors ${
              mode === tab.mode
                ? "bg-neutral-100 text-neutral-950"
                : "text-neutral-400 hover:text-neutral-200"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <h1 className="text-lg font-semibold text-neutral-100">{copy.title}</h1>
      <p className="mt-1 mb-5 text-xs text-neutral-400">{copy.subtitle}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs text-neutral-400">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={mode === "admin" ? "admin@ehrinsight.local" : "you@example.com"}
            className="w-full rounded-sm border border-neutral-800 bg-[#0a0a0a] px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-600 focus:border-neutral-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1.5 block text-xs text-neutral-400">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={mode === "register" ? 8 : undefined}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={mode === "register" ? "Min 8 characters" : "••••••••"}
            className="w-full rounded-sm border border-neutral-800 bg-[#0a0a0a] px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-600 focus:border-neutral-500 focus:outline-none"
          />
        </div>

        {error && (
          <p className="rounded-sm border border-red-900/60 bg-red-950/40 px-3 py-2 text-xs text-red-300">
            {error}
          </p>
        )}

        {success && (
          <p className="rounded-sm border border-emerald-900/60 bg-emerald-950/40 px-3 py-2 text-xs text-emerald-300">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer rounded-sm bg-neutral-100 py-2 text-sm font-medium text-neutral-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Please wait..." : copy.button}
        </button>
      </form>

      <p className="mt-5 text-center text-xs text-neutral-500">
        {copy.footerText}{" "}
        <Link href={copy.footerHref} className="text-neutral-200 hover:underline">
          {copy.footerLink}
        </Link>
      </p>
    </div>
  );
}
