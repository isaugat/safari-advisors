import { db, requireStaff } from "@/lib/auth";
import { serviceLabels } from "@/content/site";
import { updateEnquiry } from "../actions";
import Tabs from "./Tabs";

export const metadata = { title: "Enquiries" };

const STATUSES = ["new", "contacted", "closed"] as const;
const TYPE_LABEL: Record<string, string> = { general: "Question", callback: "Call back", appointment: "Meeting" };
const fmt = (d: string) => new Date(d).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kathmandu" });

type Enquiry = {
  id: number; created_at: string; type: string; name: string; email: string | null; phone: string | null;
  service: string | null; preferred_date: string | null; message: string | null; status: string; notes: string | null;
};

export default async function Enquiries({ searchParams }: PageProps<"/admin">) {
  await requireStaff();
  const sp = await searchParams;
  const status = STATUSES.find((s) => s === sp.status);
  // shortcut: newest 200 only, no pagination; add paging if the closed list grows past that.
  let q = db().from("enquiries").select("*").order("created_at", { ascending: false }).limit(200);
  if (status) q = q.eq("status", status);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  const rows = data as Enquiry[];

  return (
    <>
      <h1 className="text-3xl">Enquiries</h1>
      <Tabs base="/admin" current={status} options={STATUSES} />
      {rows.length === 0 && <p className="mt-10 text-muted">Nothing here.</p>}
      <ul className="mt-6 space-y-4">
        {rows.map((r) => (
          <li key={r.id} className="rounded-lg border border-line bg-white p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-ink">
                {r.name} <span className="ml-2 rounded bg-tint px-2 py-0.5 text-xs font-normal text-ink">{TYPE_LABEL[r.type]}</span>
              </p>
              <p className="text-xs text-muted">{fmt(r.created_at)}</p>
            </div>
            <p className="mt-1 flex flex-wrap gap-x-4 text-sm">
              {r.email && <a href={`mailto:${r.email}`} className="text-brand hover:underline">{r.email}</a>}
              {r.phone && <a href={`tel:${r.phone}`} className="text-brand hover:underline">{r.phone}</a>}
              {r.service && <span>{r.service.split(", ").map((s) => serviceLabels[s] ?? (s === "other" ? "Other" : s)).join(", ")}</span>}
              {r.preferred_date && <span>Preferred: {r.preferred_date}</span>}
            </p>
            {r.message && <p className="mt-3 text-sm whitespace-pre-line">{r.message}</p>}
            <form action={updateEnquiry} className="mt-4 flex flex-wrap items-end gap-3 border-t border-line pt-4">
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
