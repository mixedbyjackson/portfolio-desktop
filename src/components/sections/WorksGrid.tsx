import type { Work } from "@/lib/types";
import { Cover } from "@/components/Cover";

export function WorksGrid({ works, onOpen }: { works: Work[]; onOpen: (slug: string) => void }) {
  return (
    <ul className="grid grid-cols-2 gap-4">
      {works.map((work) => (
        <li key={work.slug}>
          <button
            type="button"
            onClick={() => onOpen(work.slug)}
            className="group block w-full overflow-hidden rounded-lg border border-line text-left transition hover:border-fg/30 focus-visible:border-fg/60"
          >
            <Cover title={work.title} cover={work.cover} className="aspect-[16/10] transition group-hover:brightness-110" sizes="320px" />
            <span className="block p-3">
              <span className="block font-medium leading-tight">{work.title}</span>
              <span className="mt-1 block font-mono text-xs text-muted">
                {work.year} · {work.type}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
