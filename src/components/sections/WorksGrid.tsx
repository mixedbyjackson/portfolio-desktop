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
            className="group block w-full overflow-hidden rounded-lg border-2 border-ink bg-white text-left transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#141414] focus-visible:shadow-[4px_4px_0_#141414]"
          >
            <Cover title={work.title} accent={work.accent} cover={work.cover} className="aspect-[16/10]" sizes="320px" />
            <span className="block p-3">
              <span className="block font-semibold leading-tight">{work.title}</span>
              <span className="mt-1 block font-mono text-xs text-ink/60">
                {work.year} · {work.type}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
