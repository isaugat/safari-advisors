import Image from "next/image";

// [file in public/clients, name, width, height]
const logos: [string, string, number, number][] = [
  ["paradise", "Paradise Tours & Travel", 159, 45],
  ["shaman", "Shaman Kathmandu", 189, 52],
  ["kathmandu-star", "Kathmandu Star Fashion", 364, 21],
  ["avalon", "Avalon Logistics", 201, 55],
  ["p-mark", "Client logo", 83, 91],
  ["ogbb", "OGBB International Law Firm", 170, 68],
  ["redstone", "Redstone Regency Hotel", 164, 137],
  ["body-data", "Body & Data", 120, 137],
  ["nepal-breweries", "Nepal Breweries", 140, 160],
  ["annapurna", "Annapurna Ventures", 200, 142],
  ["shristi", "Shristi School", 198, 65],
  ["bari-co", "Bari Co.", 167, 136],
  ["sichuan-town", "Sichuan Town Restaurant", 167, 168],
  ["urban-chiya", "Urban Chiya", 175, 170],
  ["ambition-guru", "Ambition Guru", 377, 141],
];
const rows = [logos.slice(0, 8), logos.slice(8)];

// Two rows scrolling opposite ways. Pausing is CSS only (see .clients in globals.css).
export default function ClientLogos() {
  return (
    <div className="clients">
      {rows.map((row, r) => (
        <div key={r} className={`marquee ${r ? "marquee-rev" : ""}`}>
          <ul>
            {[...row, ...row].map(([file, name, w, h], i) => (
              <li
                key={i}
                aria-hidden={i >= row.length || undefined}
                className="group mr-5 grid h-24 w-50 shrink-0 place-items-center rounded-[10px] bg-white shadow-[0_1px_2px_rgba(31,38,85,0.06)] transition hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(31,38,85,0.12)]"
              >
                <Image src={`/clients/${file}.png`} alt={i < row.length ? name : ""} width={w} height={h} className="max-h-14 w-auto max-w-40 object-contain opacity-85 transition group-hover:opacity-100" />
              </li>
            ))}
          </ul>
        </div>
      ))}
      {/* Hidden; appears only when reached with the Tab key, so keyboard users can still stop the motion */}
      <label className="clients-pause sr-only text-[13px] text-muted focus-within:not-sr-only">
        <input type="checkbox" className="size-4 accent-brand" /> Pause the scrolling logos
      </label>
    </div>
  );
}
