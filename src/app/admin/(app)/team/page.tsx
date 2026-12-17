import ActionForm from "@/components/ActionForm";
import { db, requireStaff } from "@/lib/auth";
import { addStaff, removeStaff, resetStaffPassword, setRole } from "../../actions";

export const metadata = { title: "Team" };

export default async function Team() {
  const me = await requireStaff("owner");
  const { data, error } = await db().from("staff").select("email, role, created_at").order("created_at");
  if (error) throw new Error(error.message);

  return (
    <>
      <h1 className="text-3xl">Team</h1>
      <p className="mt-2 max-w-2xl text-sm">
        <strong className="text-ink">Owners</strong> see everything and manage the team.{" "}
        <strong className="text-ink">Staff</strong> handle enquiries, applications and subscribers.
      </p>

      <div className="mt-8 overflow-x-auto rounded-lg border border-line bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-muted">
            <tr><th className="p-3">Email</th><th className="p-3">Role</th><th className="p-3" /></tr>
          </thead>
          <tbody>
            {data.map((s) => (
              <tr key={s.email} className="border-t border-line">
                <td className="p-3 text-ink">{s.email}{s.email === me.email && <span className="text-muted"> (you)</span>}</td>
                <td className="p-3">
                  {s.email === me.email ? s.role : (
                    <form action={setRole} className="flex gap-2">
                      <input type="hidden" name="email" value={s.email} />
                      <select name="role" defaultValue={s.role} className="field w-auto py-1" aria-label={`Role for ${s.email}`}>
                        <option value="staff">staff</option>
                        <option value="owner">owner</option>
                      </select>
                      <button className="text-brand hover:underline">Save</button>
                    </form>
                  )}
                </td>
                <td className="p-3 text-right">
                  {s.email !== me.email && (
                    <form action={removeStaff}>
                      <input type="hidden" name="email" value={s.email} />
                      <button className="text-red-700 hover:underline">Remove</button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section className="rounded-lg border border-line bg-white p-6">
          <h2 className="text-xl">Add a person</h2>
          <p className="mt-1 text-sm">Set a temporary password and share it with them privately. They change it under Account.</p>
          <ActionForm action={addStaff} submit="Add" className="mt-5 space-y-4">
            <input name="email" type="email" required placeholder="Email" className="field" aria-label="Email" autoComplete="off" />
            <select name="role" defaultValue="staff" className="field" aria-label="Role">
              <option value="staff">Staff</option>
              <option value="owner">Owner</option>
            </select>
            <input name="password" type="text" required minLength={10} placeholder="Temporary password (10+ characters)" className="field" aria-label="Temporary password" autoComplete="off" />
          </ActionForm>
        </section>
        <section className="rounded-lg border border-line bg-white p-6">
          <h2 className="text-xl">Reset someone&apos;s password</h2>
          <ActionForm action={resetStaffPassword} submit="Reset" className="mt-5 space-y-4">
            <select name="email" className="field" aria-label="Person">
              {data.filter((s) => s.email !== me.email).map((s) => <option key={s.email}>{s.email}</option>)}
            </select>
            <input name="password" type="text" required minLength={10} placeholder="New temporary password" className="field" aria-label="New password" autoComplete="off" />
          </ActionForm>
        </section>
      </div>
    </>
  );
}
