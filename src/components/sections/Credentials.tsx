import type { Credentials as CredentialsData } from "@/lib/types";

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-ink/20 bg-white px-3 py-1 text-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Credentials({ credentials }: { credentials: CredentialsData }) {
  return (
    <div className="space-y-7">
      <section>
        <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-ink/60">Roles</h3>
        <ol className="relative space-y-5 border-l-2 border-ink/15 pl-5">
          {credentials.timeline.map((entry) => (
            <li key={`${entry.period}-${entry.role}`} className="relative">
              <span className="absolute -left-[27px] top-1.5 size-3 rounded-full border-2 border-ink bg-accent" aria-hidden="true" />
              <p className="font-mono text-xs text-ink/60">{entry.period}</p>
              <p className="font-semibold">{entry.role}</p>
              <p className="text-sm text-ink/70">{entry.organisation}</p>
              {entry.detail && <p className="mt-1 text-sm leading-relaxed text-ink/80">{entry.detail}</p>}
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-ink/60">Qualifications</h3>
        <ul className="space-y-2">
          {credentials.qualifications.map((q) => (
            <li key={q.title} className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-2">
              <span>
                <span className="font-medium">{q.title}</span>
                <span className="text-sm text-ink/70"> · {q.institution}</span>
              </span>
              <span className="font-mono text-xs text-ink/60">{q.year}</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-ink/60">Studios</h3>
        <Chips items={credentials.studios} />
      </section>
      <section>
        <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-ink/60">Clients</h3>
        <Chips items={credentials.clients} />
      </section>
    </div>
  );
}
