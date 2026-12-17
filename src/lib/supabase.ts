import { createClient } from "@supabase/supabase-js";

// Server-only client with the service role key: bypasses row-level security.
// Never import this from a client component.
export function adminDb() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url?.startsWith("https://") || !key || key.startsWith("paste-")) return null; // unset or still a placeholder
  return createClient(url, key, { auth: { persistSession: false } });
}
