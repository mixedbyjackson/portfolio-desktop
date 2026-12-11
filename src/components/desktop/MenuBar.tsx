"use client";

import { SoundToggle, ThemeToggle } from "@/components/controls";

const items = [
  { id: "bio", label: "About" },
  { id: "works", label: "Works" },
  { id: "credentials", label: "Credentials" },
  { id: "future", label: "Future" },
];

export function MenuBar({ name, onOpen }: { name: string; onOpen: (id: string) => void }) {
  return (
    <header className="relative z-[1000] flex h-12 shrink-0 items-center gap-1 px-4">
      <button type="button" onClick={() => onOpen("bio")} className="mr-3 rounded px-2 py-1 text-[15px] font-medium tracking-tight">
        {name}
      </button>
      <nav aria-label="Sections" className="flex items-center gap-0.5">
        {items.map((item) => (
          <button key={item.id} type="button" onClick={() => onOpen(item.id)} className="rounded px-2 py-1 text-sm text-muted transition hover:text-fg">
            {item.label}
          </button>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-1">
        <SoundToggle />
        <ThemeToggle />
        <button
          type="button"
          onClick={() => onOpen("contact")}
          className="ml-2 rounded-full border border-line px-3.5 py-1 text-sm transition hover:bg-fg hover:text-bg"
        >
          Contact
        </button>
      </div>
    </header>
  );
}
