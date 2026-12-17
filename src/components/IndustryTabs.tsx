"use client";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";

export type IndustryTab = { name: string; label: string; title: string; body: string; points: string[] };

// Accessible tabs: arrow keys move between tabs, only the active tab is in the Tab order.
export default function IndustryTabs({ items }: { items: IndustryTab[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = items[active];

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + items.length) % items.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className="flex flex-wrap">
      <div role="tablist" aria-label="Industries" aria-orientation="vertical" onKeyDown={onKey} className="flex w-full flex-col md:max-w-80 md:flex-[1_1_260px]">
        {items.map((it, i) => (
          <button
            key={it.name}
            ref={(el) => { refs.current[i] = el; }}
            role="tab"
            id={`tab-${it.name}`}
            aria-selected={i === active}
            aria-controls="industry-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`flex min-h-13 items-center justify-between border-b border-white/25 px-4 py-3 text-left text-lg font-medium text-white transition-colors ${i === active ? "bg-[#2a4f95]" : "hover:bg-white/8"}`}
          >
            {it.label}
            {i === active && (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            )}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="industry-panel" aria-labelledby={`tab-${cur.name}`} className="min-w-0 flex-[999_1_420px] bg-navy-2 px-6 py-10 md:px-12">
        <h3 className="max-w-xl text-3xl leading-tight text-white">{cur.title}</h3>
        <p className="mt-5 mb-8 max-w-2xl text-[15px] leading-relaxed text-[#dfe6ff]">{cur.body}</p>
        <p className="mb-4 text-2xl font-bold">What we provide</p>
        <ul className="space-y-3 text-[15px]">
          {cur.points.map((p) => (
            <li key={p} className="flex items-baseline gap-3"><span aria-hidden className="text-sky">▶</span>{p}</li>
          ))}
        </ul>
        <Link href={`/industry/${cur.name}`} className="mt-8 inline-block border-b border-sky pb-1 text-[15px] hover:border-white">
          See how we help {cur.label} businesses
        </Link>
      </div>
    </div>
  );
}
