import ActionForm from "@/components/ActionForm";
import { requireStaff } from "@/lib/auth";
import { changePassword, signOut } from "../../actions";

export const metadata = { title: "Account" };

export default async function Account() {
  const me = await requireStaff();
  return (
    <>
      <h1 className="text-3xl">Account</h1>
      <p className="mt-2 text-sm">Signed in as {me.email} ({me.role}).</p>
      <section className="mt-8 max-w-md rounded-lg border border-line bg-white p-6">
        <h2 className="text-xl">Change password</h2>
        <ActionForm action={changePassword} submit="Change password" className="mt-5 space-y-4">
          <input name="password" type="password" required minLength={10} placeholder="New password (10+ characters)" className="field" aria-label="New password" autoComplete="new-password" />
          <input name="confirm" type="password" required minLength={10} placeholder="Repeat new password" className="field" aria-label="Repeat new password" autoComplete="new-password" />
        </ActionForm>
      </section>
      <form action={signOut} className="mt-8">
        <button className="text-sm text-red-700 hover:underline">Sign out</button>
      </form>
    </>
  );
}
