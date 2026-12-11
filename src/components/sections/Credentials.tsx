import type { Credentials as CredentialsData } from "@/lib/types";
import { Label } from "./Label";

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line px-3 py-1 text-sm text-fg/85">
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
        <Label>Roles</Label>
        <ol className="space-y-4 border-l border-line pl-5">
          {credentials.timeline.map((entry) => (
            <li key={`${entry.period}-${entry.role}`} className="relative">
              <span className="absolute -left-[23.5px] top-[7px] size-2 rounded-full bg-fg" aria-hidden="true" />
              <p className="font-mono text-xs text-muted">{entry.period}</p>
              <p className="font-medium">{entry.role}</p>
              <p className="text-sm text-muted">{entry.organisation}</p>
              {entry.detail && <p className="mt-1 text-sm leading-relaxed text-fg/80">{entry.detail}</p>}
            </li>
          ))}
        </ol>
      </section>
      <section>
        <Label>Qualifications</Label>
        <ul>
          {credentials.qualifications.map((q) => (
            <li key={q.title} className="flex items-baseline justify-between gap-4 border-b border-line py-2">
              <span>
                <span className="font-medium">{q.title}</span>
                <span className="text-sm text-muted"> · {q.institution}</span>
              </span>
              <span className="font-mono text-xs text-muted">{q.year}</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <Label>Studios</Label>
        <Chips items={credentials.studios} />
      </section>
      <section>
        <Label>Clients</Label>
        <Chips items={credentials.clients} />
      </section>
    </div>
  );
}
