"use client";

import Link from "next/link";
import LogoutButton from "./LogoutButton";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const supabase = createSupabaseBrowserClient();
  const [user, setUser] = useState<any>(null);

  // Initialize auth state & listen to changes
  useEffect(() => {
    // 1️⃣ Get current session on mount
    supabase.auth.getUser().then(({ data }) => setUser(data.user));

    // 2️⃣ Subscribe to auth changes (login/logout, multi-tab sync)
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    // Cleanup subscription on unmount
    return () => listener.subscription.unsubscribe();
  }, [supabase]);

  return (
    <nav className="sticky top-0 z-50 border-b border-black bg-transparent px-6 py-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Logo / App Name */}
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-black"
        >
          Auth Ninja
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6 text-sm font-medium text-black">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="hover:opacity-70 transition"
              >
                Dashboard
              </Link>

              <Link
                href="/practice"
                className="hover:opacity-70 transition"
              >
                Practice
              </Link>

              {/* Logout button updates Navbar immediately */}
              <LogoutButton onLogout={() => setUser(null)} />
            </>
          ) : null}
        </div>
      </div>
    </nav>
  );
}
