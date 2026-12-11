"use client";

import { useEffect, useState } from "react";

type Props = {
  name: string;
  onOpen: (id: string) => void;
};

const items = [
  { id: "bio", label: "About" },
  { id: "works", label: "Works" },
  { id: "credentials", label: "Credentials" },
  { id: "future", label: "Future" },
];

function Clock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  if (!now) return null;
  return (
    <time dateTime={now.toISOString()} className="font-mono text-xs tabular-nums">
      {now.toLocaleDateString(undefined, { weekday: "short" })}{" "}
      {now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
    </time>
  );
}

export function MenuBar({ name, onOpen }: Props) {
  return (
    <header className="relative z-[1000] flex h-10 shrink-0 items-center gap-1 border-b-2 border-ink bg-paper px-3 text-ink">
      <button type="button" onClick={() => onOpen("bio")} className="mr-2 flex items-center gap-2 rounded px-2 py-1 font-bold hover:bg-ink/10">
        <span className="size-3 rounded-full border-2 border-ink bg-accent" aria-hidden="true" />
        {name}
      </button>
      <nav aria-label="Sections" className="flex items-center gap-1">
        {items.map((item) => (
          <button key={item.id} type="button" onClick={() => onOpen(item.id)} className="rounded px-2 py-1 text-sm hover:bg-ink/10">
            {item.label}
          </button>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-4">
        <Clock />
        <button
          type="button"
          onClick={() => onOpen("contact")}
          className="rounded-md border-2 border-ink bg-accent px-3 py-0.5 text-sm font-semibold hover:brightness-105"
        >
          Contact
        </button>
      </div>
    </header>
  );
}
