"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useState } from "react";

type Props = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: Props) {
  const supabase = createSupabaseBrowserClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }

      // Let the loading bar stay visible briefly before route change
      window.location.href = "/dashboard";
    } catch (err: any) {
      setError(err.message || "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <div className="relative max-w-md w-full">
      {/* Gmail-style loading bar */}
      {loading && (
        <div className="absolute top-0 left-0 h-1 w-full overflow-hidden rounded-t-2xl">
          <div className="h-full w-1/3 animate-loading-bar bg-gray-900" />
        </div>
      )}

      <form
        action={handleSubmit}
        className="space-y-6 rounded-2xl bg-white p-8 shadow-sm"
      >
        <h1 className="text-2xl font-semibold text-gray-900">
          {mode === "signup" ? "Create an account" : "Welcome back"}
        </h1>

        {error && (
          <p className="text-sm font-medium text-red-600">{error}</p>
        )}

        <div className="flex flex-col gap-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            autoComplete="email"
            required
            disabled={loading}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900 disabled:opacity-50"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            autoComplete={
              mode === "signup" ? "new-password" : "current-password"
            }
            required
            disabled={loading}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900 disabled:opacity-50"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-gray-900 py-2 text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mode === "signup" ? "Sign up" : "Log in"}
        </button>
      </form>
    </div>
  );
}
