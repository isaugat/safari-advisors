import { db, requireStaff } from "@/lib/auth";
import { updateApplication } from "../../actions";
import Tabs from "../Tabs";

export const metadata = { title: "Applications" };

const STATUSES = ["new", "shortlisted", "rejected", "hired"] as const;
const fmt = (d: string) => new Date(d).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kathmandu" });

type Application = {
  id: number; created_at: string; name: string; email: string; phone: string | null;
  position: string | null; message: string | null; status: string; notes: string | null;
};

export default async function Applications({ searchParams }: PageProps<"/admin/applications">) {
  await requireStaff();
  const sp = await searchParams;
  const status = STATUSES.find((s) => s === sp.status);
  // shortcut: newest 200 only, no pagination.
  let q = db().from("applications").select("id, created_at, name, email, phone, position, message, status, notes").order("created_at", { ascending: false }).limit(200);
  if (status) q = q.eq("status", status);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  const rows = data as Application[];

  return (
    <>
      <h1 className="text-3xl">Applications</h1>
      <Tabs base="/admin/applications" current={status} options={STATUSES} />
      {rows.length === 0 && <p className="mt-10 text-muted">Nothing here.</p>}
      <ul className="mt-6 space-y-4">
        {rows.map((r) => (
          <li key={r.id} className="rounded-lg border border-line bg-white p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-ink">
                {r.name} <span className="ml-2 text-sm font-normal text-muted">{r.position}</span>
              </p>
              <p className="text-xs text-muted">{fmt(r.created_at)}</p>
            </div>
            <p className="mt-1 flex flex-wrap gap-x-4 text-sm">
              <a href={`mailto:${r.email}`} className="text-brand hover:underline">{r.email}</a>
              {r.phone && <a href={`tel:${r.phone}`} className="text-brand hover:underline">{r.phone}</a>}
              <a href={`/admin/cv/${r.id}`} target="_blank" rel="noopener" className="font-medium text-brand hover:underline">Open CV ↗</a>
            </p>
            {r.message && <p className="mt-3 text-sm whitespace-pre-line">{r.message}</p>}
            <form action={updateApplication} className="mt-4 flex flex-wrap items-end gap-3 border-t border-line pt-4">
              <input type="hidden" name="id" value={r.id} />
              <select name="status" defaultValue={r.status} className="field w-auto" aria-label="Status">
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <input name="notes" defaultValue={r.notes ?? ""} placeholder="Internal notes" className="field min-w-0 flex-1" aria-label="Notes" />
              <button className="btn py-2">Save</button>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
