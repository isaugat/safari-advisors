import { db, requireStaff } from "@/lib/auth";
import { removeSubscriber } from "../../actions";

export const metadata = { title: "Subscribers" };

const fmt = (d: string) => new Date(d).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kathmandu" });

export default async function Subscribers() {
  await requireStaff();
  // shortcut: newest 1000 only (Supabase's own limit), add pages if the list outgrows it.
  const { data, count, error } = await db().from("subscribers").select("email, created_at", { count: "exact" }).order("created_at", { ascending: false }).limit(1000);
  if (error) throw new Error(error.message);

  return (
    <>
      <h1 className="text-3xl">Subscribers</h1>
      <p className="mt-2 text-sm">{count} newsletter {count === 1 ? "sign-up" : "sign-ups"}, newest first. Remove anyone who asks to unsubscribe.</p>
      {data.length === 0 ? <p className="mt-10 text-muted">Nothing here.</p> : (
        <div className="mt-8 overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase text-muted">
              <tr><th className="p-3">Email</th><th className="p-3">Signed up</th><th className="p-3" /></tr>
            </thead>
            <tbody>
              {data.map((s) => (
                <tr key={s.email} className="border-t border-line">
                  <td className="p-3"><a href={`mailto:${s.email}`} className="text-brand hover:underline">{s.email}</a></td>
                  <td className="p-3 whitespace-nowrap">{fmt(s.created_at)}</td>
                  <td className="p-3 text-right">
                    <form action={removeSubscriber}>
                      <input type="hidden" name="email" value={s.email} />
                      <button className="text-red-700 hover:underline" aria-label={`Remove ${s.email}`}>Remove</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
