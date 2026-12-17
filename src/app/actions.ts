"use server";
import { notify, serviceNames, welcomeSubscriber } from "@/lib/mail";
import { adminDb } from "@/lib/supabase";

export type FormState = { ok: boolean; message: string } | null;

// shortcut: honeypot only, no rate limit; add Vercel BotID or Turnstile if spam shows up.
const TYPES = ["general", "callback", "appointment"] as const;
const SUBJECTS: Record<string, string> = { general: "New enquiry", callback: "Call-back request", appointment: "Appointment request" };
const str = (fd: FormData, k: string, max = 200) => String(fd.get(k) ?? "").trim().slice(0, max);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitEnquiry(_: FormState, fd: FormData): Promise<FormState> {
  if (str(fd, "website")) return { ok: true, message: "Thanks! We'll be in touch." }; // honeypot: bots fill it
  const row = {
    type: str(fd, "type"),
    name: str(fd, "name", 100),
    email: str(fd, "email", 200),
    phone: str(fd, "phone", 30),
    service: fd.getAll("service").map(String).filter(Boolean).join(", ").slice(0, 300), // contact page allows several
    preferred_date: str(fd, "preferred_date", 10) || null,
    message: str(fd, "message", 3000),
  };
  const bestTime = str(fd, "best_time", 20); // booking pop-up; both are kept in the message so they need no extra column
  const replyBy = str(fd, "reply_by", 20); // "Let's connect" pop-up
  if (bestTime) row.message = `Best time to call: ${bestTime}\n${row.message}`.trim();
  if (replyBy) row.message = `Reply by: ${replyBy}\n${row.message}`.trim();
  if (!TYPES.includes(row.type as (typeof TYPES)[number])) row.type = "general";
  if (!row.name) return { ok: false, message: "Please tell us your name." };
  if (!row.email && !row.phone) return { ok: false, message: "Please add an email or phone number." };
  if (row.email && !EMAIL.test(row.email)) return { ok: false, message: "That email doesn't look right." };
  if (row.preferred_date && !/^\d{4}-\d{2}-\d{2}$/.test(row.preferred_date)) row.preferred_date = null;

  const db = adminDb();
  if (!db) return { ok: false, message: "Our form is not connected yet. Please call or email us instead." };
  const { error } = await db.from("enquiries").insert(row);
  if (error) {
    console.error("enquiry insert failed", error);
    return { ok: false, message: "Something went wrong. Please call or email us instead." };
  }
  notify({
    subject: `${SUBJECTS[row.type]} from ${row.name}`,
    fields: {
      Name: row.name,
      Phone: row.phone,
      Email: row.email,
      Service: serviceNames(row.service),
      "Preferred date": row.preferred_date,
      Message: row.message,
    },
    adminPath: "/admin",
    replyTo: row.email,
  });
  return { ok: true, message: "Thanks! We'll get back to you within one working day." };
}

const MAX_CV = 5 * 1024 * 1024;

export async function submitApplication(_: FormState, fd: FormData): Promise<FormState> {
  if (str(fd, "website")) return { ok: true, message: "Thanks for applying!" };
  const name = str(fd, "name", 100);
  const email = str(fd, "email", 200);
  const cv = fd.get("cv");
  if (!name || !EMAIL.test(email)) return { ok: false, message: "Please add your name and a valid email." };
  if (!(cv instanceof File) || cv.size === 0) return { ok: false, message: "Please attach your CV." };
  if (cv.size > MAX_CV) return { ok: false, message: "CV must be under 5 MB." };
  if (cv.type !== "application/pdf") return { ok: false, message: "Please upload your CV as a PDF." };

  const db = adminDb();
  if (!db) return { ok: false, message: `Applications are not connected yet. Please email your CV instead.` };
  const path = `${Date.now()}-${crypto.randomUUID()}.pdf`;
  const up = await db.storage.from("cvs").upload(path, cv, { contentType: "application/pdf" });
  if (up.error) {
    console.error("cv upload failed", up.error);
    return { ok: false, message: "Upload failed. Please try again or email your CV." };
  }
  const phone = str(fd, "phone", 30);
  const position = str(fd, "position", 120) || "General application";
  const message = str(fd, "message", 3000);
  const { error } = await db.from("applications").insert({ name, email, phone, position, message, cv_path: path });
  if (error) {
    await db.storage.from("cvs").remove([path]); // don't leave an orphaned CV
    console.error("application insert failed", error);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
  // The CV stays in private storage: the email links to the admin area instead of attaching it.
  notify({
    subject: `Job application from ${name}`,
    fields: { Name: name, Email: email, Phone: phone, Position: position, Message: message },
    adminPath: "/admin/applications",
    replyTo: email,
  });
  return { ok: true, message: "Thanks for applying! We'll review your CV and get in touch." };
}

export async function subscribe(_: FormState, fd: FormData): Promise<FormState> {
  if (str(fd, "website")) return { ok: true, message: "You're subscribed." };
  const email = str(fd, "email", 200).toLowerCase();
  if (!EMAIL.test(email)) return { ok: false, message: "That email doesn't look right." };
  const db = adminDb();
  if (!db) return { ok: false, message: "Sign-ups are not connected yet." };
  // upsert: signing up twice is not an error
  const { data, error } = await db.from("subscribers").upsert({ email }, { onConflict: "email", ignoreDuplicates: true }).select();
  if (error) {
    console.error("subscribe failed", error);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
  if (data.length) welcomeSubscriber(email); // empty when already signed up: thank them once only
  return { ok: true, message: "You're subscribed. Thanks!" };
}
