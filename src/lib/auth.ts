import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createServerClient } from "@supabase/ssr";
import { adminDb } from "./supabase";

export type Role = "owner" | "staff";
export type Staff = { email: string; role: Role };

// Cookie-based Supabase Auth client. Server-only: it holds the secret key, the browser only gets session cookies.
export async function authClient() {
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Server components can't set cookies; the proxy refreshes the session instead.
        }
      },
    },
  });
}

export function db() {
  const d = adminDb();
  if (!d) throw new Error("Supabase is not configured: fill in web/.env.local");
  return d;
}

// Signed in AND listed in the staff table. Checked on every request, so removing someone takes effect at once.
export const getStaff = cache(async (): Promise<Staff | null> => {
  const {
    data: { user },
  } = await (await authClient()).auth.getUser();
  if (!user?.email) return null;
  const { data, error } = await db().from("staff").select("email, role").eq("email", user.email.toLowerCase()).maybeSingle();
  if (error) throw new Error(`staff lookup failed: ${error.message}`);
  return (data as Staff) ?? null;
});

export async function requireStaff(role?: Role) {
  const me = await getStaff();
  if (!me) redirect("/admin/login");
  if (role === "owner" && me.role !== "owner") redirect("/admin");
  return me;
}
