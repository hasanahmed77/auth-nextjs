"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

type Props = {
  onLogout?: () => void;
};

export default function LogoutButton({ onLogout }: Props) {
  const supabase = createSupabaseBrowserClient();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();

    // Update parent state
    if (onLogout) onLogout();

    // SPA redirect to login page
    router.push("/");
  };

  return (
    <button
      onClick={handleLogout}
      className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition hover:opacity-80"
    >
      Logout
    </button>
  );
}
