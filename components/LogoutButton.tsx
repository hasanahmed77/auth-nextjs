"use client";

import { logout } from "@/lib/supabase/serverActions/logout";

export default function LogoutButton() {
  return (
    <button
      onClick={async () => {
        await logout();
      }}
      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-500"
    >
      Logout
    </button>
  );
}
