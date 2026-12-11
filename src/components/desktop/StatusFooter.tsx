"use client";

import { useEffect, useState } from "react";
import type { Profile } from "@/lib/types";

type Props = {
  profile: Profile;
  minimized: { id: string; title: string }[];
  onRestore: (id: string) => void;
  onContact: () => void;
};

function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

function LocalTime({ timezone }: { timezone: string }) {
  const now = useNow();
  if (!now) return <span>&nbsp;</span>;
  const date = now.toLocaleDateString("en-GB", { timeZone: timezone, weekday: "short", day: "2-digit", month: "short", year: "numeric" });
  const time = now.toLocaleTimeString("en-GB", { timeZone: timezone, hour12: false });
  const offset = new Intl.DateTimeFormat("en-GB", { timeZone: timezone, timeZoneName: "shortOffset" })
    .formatToParts(now)
    .find((part) => part.type === "timeZoneName")?.value;
  return (
    <time dateTime={now.toISOString()} className="tabular-nums">
      {date.toUpperCase()} · {time} {offset && <span className="text-muted">({offset.replace("GMT", "UTC")})</span>}
    </time>
  );
}

export function StatusFooter({ profile, minimized, onRestore, onContact }: Props) {
  return (
    <footer className="relative z-[1000] grid h-14 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 font-mono text-[11px]">
      <div className="leading-relaxed">
        <p className="uppercase tracking-wider text-muted">{profile.location}</p>
        <LocalTime timezone={profile.timezone} />
      </div>

      <ul aria-label="Minimised windows" className="flex max-w-[50vw] gap-1.5 overflow-x-auto">
        {minimized.map((w) => (
          <li key={w.id}>
            <button type="button" onClick={() => onRestore(w.id)} className="max-w-48 truncate rounded-md border border-line bg-surface px-2.5 py-1 hover:border-fg/40">
              {w.title}
            </button>
          </li>
        ))}
      </ul>

      <button type="button" onClick={onContact} className="flex items-center gap-2 justify-self-end font-sans text-sm hover:underline">
        <span className="status-dot size-2 rounded-full bg-fg" aria-hidden="true" />
        {profile.availability}
      </button>
    </footer>
  );
}
