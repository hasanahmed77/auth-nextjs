import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full rounded-2xl bg-white p-8 shadow-sm space-y-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Personalized Practice Generator
        </h1>

        <p className="text-gray-600">
          Generate worksheets tailored to your learning progress.
        </p>

        <div className="flex gap-3">
          <a
            href="/auth/login"
            className="flex-1 rounded-lg bg-gray-900 px-4 py-2 text-center text-white hover:bg-gray-800 transition"
          >
            Log in
          </a>
          <a
            href="/auth/signup"
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-center text-gray-900 hover:bg-gray-100 transition"
          >
            Sign up
          </a>
        </div>
      </div>
    </main>
  );
}
