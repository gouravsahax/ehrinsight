"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

const Navbar = () => {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <header className="w-full border-b border-neutral-800/80">
      <nav className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-3.5">
        <div className="flex items-center gap-7">
          <Link
            href="/"
            className="dela-gothic-one-regular text-sm tracking-wide text-neutral-100"
          >
            EHR INSIGHT
          </Link>
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="text-xs text-neutral-400 transition-colors hover:text-neutral-100"
            >
              Home
            </Link>
            {user && (
              <>
                <Link
                  href="/query"
                  className="text-xs text-neutral-400 transition-colors hover:text-neutral-100"
                >
                  Query
                </Link>
                <Link
                  href="/upload"
                  className="text-xs text-neutral-400 transition-colors hover:text-neutral-100"
                >
                  Upload
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {loading ? null : user ? (
            <>
              <Link
                href="/profile"
                className="rounded-sm border border-neutral-800 px-3 py-1.5 text-xs text-neutral-300 transition-colors hover:border-neutral-600 hover:text-neutral-100"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="cursor-pointer rounded-sm border border-neutral-800 px-3 py-1.5 text-xs text-neutral-400 transition-colors hover:border-neutral-600 hover:text-neutral-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-sm border border-neutral-800 px-3 py-1.5 text-xs text-neutral-300 transition-colors hover:border-neutral-600 hover:text-neutral-100"
              >
                Login
              </Link>
              <Link
                href="/admin"
                className="rounded-sm border border-neutral-800 px-3 py-1.5 text-xs text-neutral-300 transition-colors hover:border-neutral-600 hover:text-neutral-100"
              >
                Admin
              </Link>
              <Link
                href="/register"
                className="rounded-sm bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-950 transition-colors hover:bg-white"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
