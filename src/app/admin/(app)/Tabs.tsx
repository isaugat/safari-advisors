import Link from "next/link";

export default function Tabs({ base, current, options }: { base: string; current?: string; options: readonly string[] }) {
  return (
    <nav className="mt-6 flex flex-wrap gap-2 text-sm">
      {[undefined, ...options].map((s) => (
        <Link
          key={s ?? "all"}
          href={s ? `${base}?status=${s}` : base}
          className={`rounded-full border px-3 py-1 capitalize ${s === current ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}
        >
          {s ?? "All"}
        </Link>
      ))}
    </nav>
  );
}
