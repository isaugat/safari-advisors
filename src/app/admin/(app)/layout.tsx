import Link from "next/link";
import { db, requireStaff } from "@/lib/auth";
import { signOut } from "../actions";

export const metadata = { title: { default: "Admin", template: "%s | Admin" }, robots: { index: false } };

async function countNew(table: "enquiries" | "applications") {
  const { count } = await db().from(table).select("id", { count: "exact", head: true }).eq("status", "new");
  return count ?? 0;
}

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const me = await requireStaff();
  const [enq, apps] = await Promise.all([countNew("enquiries"), countNew("applications")]);
  const nav = [
    { href: "/admin", label: "Enquiries", badge: enq },
    { href: "/admin/applications", label: "Applications", badge: apps },
    { href: "/admin/subscribers", label: "Subscribers", badge: 0 },
    ...(me.role === "owner" ? [{ href: "/admin/team", label: "Team", badge: 0 }] : []),
    { href: "/admin/account", label: "Account", badge: 0 },
  ];

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="bg-ink text-white/80 md:w-56 md:shrink-0">
        <div className="flex items-center justify-between p-5 md:block">
          <Link href="/admin" className="text-lg font-bold text-white">Safari Admin</Link>
          <p className="text-xs text-white/50 md:mt-1">{me.email} · {me.role}</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 text-sm md:flex-col md:pb-0">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="flex items-center justify-between gap-3 rounded-md px-3 py-2 whitespace-nowrap hover:bg-white/10 hover:text-white">
              {n.label}
              {n.badge > 0 && <span className="rounded-full bg-brand px-2 text-xs text-white">{n.badge}</span>}
            </Link>
          ))}
        </nav>
        <div className="hidden space-y-1 p-3 text-sm md:block">
          <Link href="/" className="block rounded-md px-3 py-2 hover:bg-white/10">View site ↗</Link>
          <form action={signOut}>
            <button className="w-full rounded-md px-3 py-2 text-left hover:bg-white/10">Sign out</button>
          </form>
        </div>
      </aside>
      <main className="flex-1 bg-slate-50 p-5 md:p-10">{children}</main>
    </div>
  );
}
