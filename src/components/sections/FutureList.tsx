import type { FutureProject } from "@/lib/types";

export function FutureList({ items }: { items: FutureProject[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.slug} className="rounded-lg border-2 border-ink bg-white p-4" style={{ boxShadow: `4px 4px 0 ${item.accent}` }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-semibold">{item.title}</p>
            <span className="rounded-full border border-ink px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide">{item.status}</span>
          </div>
          <p className="mt-1 font-mono text-xs text-ink/60">ETA {item.eta}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink/85">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
