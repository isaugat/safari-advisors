import Image from "next/image";
import { redirect } from "next/navigation";
import ActionForm from "@/components/ActionForm";
import { getStaff } from "@/lib/auth";
import { signIn } from "../actions";

export const metadata = { title: "Admin sign in", robots: { index: false } };

export default async function Login() {
  if (await getStaff()) redirect("/admin");
  return (
    <main className="grid min-h-screen place-items-center bg-tint px-5">
      <div className="w-full max-w-sm rounded-xl bg-white p-8 shadow-sm">
        <div className="flex items-center gap-2 font-semibold text-ink">
          <Image src="/Vectorlogo.png" alt="" width={28} height={28} /> Safari Advisor
        </div>
        <h1 className="mt-6 text-2xl">Admin sign in</h1>
        <div className="mt-6">
          <ActionForm action={signIn} submit="Sign in">
            <label className="block space-y-1.5 text-sm font-medium text-ink">
              <span>Email</span>
              <input name="email" type="email" required autoComplete="username" className="field" />
            </label>
            <label className="block space-y-1.5 text-sm font-medium text-ink">
              <span>Password</span>
              <input name="password" type="password" required autoComplete="current-password" className="field" />
            </label>
          </ActionForm>
        </div>
        <p className="mt-6 text-xs text-muted">Forgot your password? Ask the owner to reset it.</p>
      </div>
    </main>
  );
}
