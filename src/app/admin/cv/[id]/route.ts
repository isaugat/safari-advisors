import { redirect } from "next/navigation";
import { db, requireStaff } from "@/lib/auth";

// Staff-only: swaps the private file for a signed link that expires in 60 seconds.
export async function GET(_: Request, { params }: RouteContext<"/admin/cv/[id]">) {
  await requireStaff();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) return new Response("Not found", { status: 404 });
  const { data } = await db().from("applications").select("cv_path").eq("id", id).maybeSingle();
  if (!data) return new Response("Not found", { status: 404 });
  const signed = await db().storage.from("cvs").createSignedUrl(data.cv_path, 60);
  if (signed.error) return new Response("CV file missing", { status: 404 });
  redirect(signed.data.signedUrl);
}
