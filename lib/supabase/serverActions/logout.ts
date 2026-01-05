"use server";

import { createSupabaseServerClient } from "../server";
import { redirect } from "next/navigation";

export async function logout() {
  const supabase = await createSupabaseServerClient();

  // Sign out the user
  await supabase.auth.signOut();

  // Redirect to login page
  redirect("/auth/login");
}
