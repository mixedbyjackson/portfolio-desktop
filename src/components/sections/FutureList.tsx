import type { FutureProject } from "@/lib/types";

export function FutureList({ items }: { items: FutureProject[] }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((item) => (
        <li key={item.slug} className="py-4 first:pt-0 last:pb-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-medium">{item.title}</p>
            <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">{item.status}</span>
          </div>
          <p className="mt-0.5 font-mono text-xs text-muted">ETA {item.eta}</p>
          <p className="mt-2 text-sm leading-relaxed text-fg/80">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
