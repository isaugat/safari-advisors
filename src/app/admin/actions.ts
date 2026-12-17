"use server";
// Every action re-checks the caller: server actions are public HTTP endpoints, the UI hiding a button is not security.
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { authClient, db, requireStaff, type Role } from "@/lib/auth";
import type { FormState } from "@/app/actions";

const str = (fd: FormData, k: string, max = 200) => String(fd.get(k) ?? "").trim().slice(0, max);
const MIN_PW = 10;

export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  const email = str(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  const sb = await authClient();
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, message: "Wrong email or password." };
  const { data, error: dbError } = await db().from("staff").select("email").eq("email", email).maybeSingle();
  if (dbError) {
    console.error("staff lookup failed", dbError);
    await sb.auth.signOut();
    return { ok: false, message: "Database error. Check the setup SQL has been run." };
  }
  if (!data) {
    await sb.auth.signOut();
    return { ok: false, message: "This account doesn't have admin access." };
  }
  redirect("/admin");
}

export async function signOut() {
  await (await authClient()).auth.signOut();
  redirect("/admin/login");
}

export async function changePassword(_: FormState, fd: FormData): Promise<FormState> {
  await requireStaff();
  const pw = String(fd.get("password") ?? "");
  if (pw.length < MIN_PW) return { ok: false, message: `Use at least ${MIN_PW} characters.` };
  if (pw !== fd.get("confirm")) return { ok: false, message: "The two passwords don't match." };
  const { error } = await (await authClient()).auth.updateUser({ password: pw });
  return error ? { ok: false, message: error.message } : { ok: true, message: "Password changed." };
}

const ENQUIRY_STATUS = ["new", "contacted", "closed"];
const APPLICATION_STATUS = ["new", "shortlisted", "rejected", "hired"];

async function updateRow(table: "enquiries" | "applications", allowed: string[], fd: FormData) {
  await requireStaff();
  const id = Number(fd.get("id"));
  const status = str(fd, "status");
  if (!Number.isInteger(id) || !allowed.includes(status)) return;
  const { error } = await db().from(table).update({ status, notes: str(fd, "notes", 3000) }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin", "layout");
}

export async function updateEnquiry(fd: FormData) {
  await updateRow("enquiries", ENQUIRY_STATUS, fd);
}

export async function updateApplication(fd: FormData) {
  await updateRow("applications", APPLICATION_STATUS, fd);
}

export async function removeSubscriber(fd: FormData) {
  await requireStaff();
  const { error } = await db().from("subscribers").delete().eq("email", str(fd, "email"));
  if (error) throw new Error(error.message);
  revalidatePath("/admin/subscribers");
}

// Supabase has no "get user by email"; teams here are small, one page covers them.
async function findUserId(email: string) {
  const { data, error } = await db().auth.admin.listUsers({ perPage: 1000 });
  if (error) throw new Error(error.message);
  return data.users.find((u) => u.email?.toLowerCase() === email)?.id;
}

export async function addStaff(_: FormState, fd: FormData): Promise<FormState> {
  await requireStaff("owner");
  const email = str(fd, "email").toLowerCase();
  const role = str(fd, "role") as Role;
  const password = String(fd.get("password") ?? "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: "Enter a valid email." };
  if (role !== "owner" && role !== "staff") return { ok: false, message: "Pick a role." };
  if (password.length < MIN_PW) return { ok: false, message: `Temporary password needs ${MIN_PW}+ characters.` };

  const existing = await findUserId(email);
  const res = existing
    ? await db().auth.admin.updateUserById(existing, { password })
    : await db().auth.admin.createUser({ email, password, email_confirm: true });
  if (res.error) return { ok: false, message: res.error.message };
  const { error } = await db().from("staff").upsert({ email, role });
  if (error) return { ok: false, message: error.message };
  revalidatePath("/admin/team");
  return { ok: true, message: `${email} can now sign in with the temporary password. Ask them to change it under Account.` };
}

export async function setRole(fd: FormData) {
  const me = await requireStaff("owner");
  const email = str(fd, "email").toLowerCase();
  const role = str(fd, "role");
  if (email === me.email || (role !== "owner" && role !== "staff")) return; // can't demote yourself
  await db().from("staff").update({ role }).eq("email", email);
  revalidatePath("/admin/team");
}

export async function resetStaffPassword(_: FormState, fd: FormData): Promise<FormState> {
  await requireStaff("owner");
  const email = str(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  if (password.length < MIN_PW) return { ok: false, message: `Needs ${MIN_PW}+ characters.` };
  const id = await findUserId(email);
  if (!id) return { ok: false, message: "No login found for that email." };
  const { error } = await db().auth.admin.updateUserById(id, { password });
  return error ? { ok: false, message: error.message } : { ok: true, message: "Password reset. Share it privately." };
}

export async function removeStaff(fd: FormData) {
  const me = await requireStaff("owner");
  const email = str(fd, "email").toLowerCase();
  if (email === me.email) return; // keeps at least one owner: you can't remove yourself
  await db().from("staff").delete().eq("email", email);
  const id = await findUserId(email);
  if (id) await db().auth.admin.deleteUser(id);
  revalidatePath("/admin/team");
}
