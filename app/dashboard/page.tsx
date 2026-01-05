import { createSupabaseServerClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // middleware already protects this, but we keep this as defense-in-depth
  if (!user) return null;

  const { data: worksheets } = await supabase
    .from("worksheets")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">
        Welcome back, {user.email}
      </h1>

      {(!worksheets || worksheets.length === 0) && (
        <div className="rounded-xl border border-dashed p-8 text-center text-gray-500">
          No worksheets yet.  
          <Link
            href="/practice"
            className="block mt-2 text-gray-900 underline"
          >
            Generate your first worksheet →
          </Link>
        </div>
      )}

      <ul className="space-y-4">
        {worksheets?.map((ws) => (
          <li
            key={ws.id}
            className="flex items-center justify-between rounded-xl border p-4"
          >
            <div>
              <p className="font-medium">
                {ws.subject} — {ws.topic}
              </p>
              <p className="text-sm text-gray-500">
                {new Date(ws.created_at).toLocaleDateString()}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span
                className={`text-sm ${
                  ws.completed ? "text-green-600" : "text-yellow-600"
                }`}
              >
                {ws.completed ? "Completed" : "In progress"}
              </span>

              <Link
                href={`/practice/${ws.id}`}
                className="text-sm underline"
              >
                View →
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
