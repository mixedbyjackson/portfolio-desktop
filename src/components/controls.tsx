"use client";

import { setSoundEnabled, useSoundEnabled } from "@/lib/sound";
import { SoundIcon, ThemeIcon } from "./icons";

const buttonClass = "flex size-8 items-center justify-center rounded-full text-muted transition hover:bg-fg/10 hover:text-fg";

export function SoundToggle() {
  const on = useSoundEnabled();
  return (
    <button type="button" onClick={() => setSoundEnabled(!on)} aria-pressed={on} aria-label={on ? "Turn interface sounds off" : "Turn interface sounds on"} className={buttonClass}>
      <SoundIcon on={on} className="size-[18px]" />
    </button>
  );
}

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark mode" className={buttonClass}>
      <ThemeIcon className="size-[18px]" />
    </button>
  );
}
