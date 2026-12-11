"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import { useCallback, useRef, useState, type ReactNode } from "react";
import type { SiteContent, Track } from "@/lib/types";
import { FileIcon, FolderIcon } from "@/components/icons";
import { Bio } from "@/components/sections/Bio";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { FutureList } from "@/components/sections/FutureList";
import { WorkDetail } from "@/components/sections/WorkDetail";
import { WorksGrid } from "@/components/sections/WorksGrid";
import { MediaPlayer } from "@/components/media/MediaPlayer";
import { MenuBar } from "./MenuBar";
import { Window } from "./Window";

type OpenWindow = { id: string; x: number; y: number };
type PlayerState = { tracks: Track[]; index: number; title: string; key: number };

const WIDTHS: Record<string, number> = {
  bio: 520,
  credentials: 580,
  contact: 480,
  works: 640,
  future: 500,
  player: 340,
};

const widthFor = (id: string) => WIDTHS[id] ?? 580;

const ICONS = [
  { id: "bio", label: "bio.txt", kind: "file", tag: "TXT" },
  { id: "credentials", label: "credentials.txt", kind: "file", tag: "TXT" },
  { id: "contact", label: "contact.txt", kind: "file", tag: "TXT" },
  { id: "works", label: "works", kind: "folder", color: "#ff6b35" },
  { id: "future", label: "future-projects", kind: "folder", color: "#2ec4b6" },
] as const;

export function Desktop({ content }: { content: SiteContent }) {
  const { profile, credentials, works, future } = content;
  const areaRef = useRef<HTMLElement>(null);
  const [windows, setWindows] = useState<OpenWindow[]>([{ id: "bio", x: 200, y: 40 }]);
  const [player, setPlayer] = useState<PlayerState | null>(null);

  const open = useCallback((id: string) => {
    setWindows((current) => {
      const existing = current.find((w) => w.id === id);
      if (existing) return [...current.filter((w) => w.id !== id), existing];

      const area = areaRef.current?.getBoundingClientRect();
      const step = current.length % 6;
      const preferredX = id === "player" ? (area ? area.width - widthFor(id) - 32 : 900) : 200 + step * 36;
      const preferredY = id === "player" ? 40 : 40 + step * 32;
      const x = area ? Math.max(16, Math.min(preferredX, area.width - widthFor(id) - 16)) : preferredX;
      const y = area ? Math.max(16, Math.min(preferredY, area.height * 0.35)) : preferredY;
      return [...current, { id, x, y }];
    });
  }, []);

  const close = useCallback((id: string) => {
    setWindows((current) => current.filter((w) => w.id !== id));
    if (id === "player") setPlayer(null);
  }, []);

  const focus = useCallback((id: string) => {
    setWindows((current) =>
      current[current.length - 1]?.id === id ? current : [...current.filter((w) => w.id !== id), current.find((w) => w.id === id)!],
    );
  }, []);

  const playTrack = useCallback(
    (tracks: Track[], index: number, title: string) => {
      setPlayer({ tracks, index, title, key: Date.now() });
      open("player");
    },
    [open],
  );

  function renderWindow(id: string): { title: string; body: ReactNode } | null {
    switch (id) {
      case "bio":
        return { title: "bio.txt", body: <Bio profile={profile} /> };
      case "credentials":
        return { title: "credentials.txt", body: <Credentials credentials={credentials} /> };
      case "contact":
        return { title: "contact.txt", body: <Contact profile={profile} /> };
      case "works":
        return { title: `works/  (${works.length} items)`, body: <WorksGrid works={works} onOpen={(slug) => open(`work:${slug}`)} /> };
      case "future":
        return { title: "future-projects/", body: <FutureList items={future} /> };
      case "player":
        return player
          ? {
              title: `player.app: ${player.title}`,
              body: <MediaPlayer key={player.key} tracks={player.tracks} initialIndex={player.index} autoPlay />,
            }
          : null;
      default: {
        const work = id.startsWith("work:") && works.find((w) => w.slug === id.slice(5));
        if (!work) return null;
        return {
          title: `works/${work.slug}`,
          body: <WorkDetail work={work} onPlayTrack={(i) => playTrack(work.tracks ?? [], i, work.title)} />,
        };
      }
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="wallpaper flex h-dvh flex-col overflow-hidden">
        <MenuBar name={profile.name} onOpen={open} />
        <main ref={areaRef} className="relative flex-1 overflow-hidden" onKeyDown={(e) => e.key === "Escape" && windows.length && close(windows[windows.length - 1].id)}>
          <nav aria-label="Desktop" className="absolute left-4 top-4 z-0">
            <ul className="grid gap-3">
              {ICONS.map((icon) => (
                <li key={icon.id}>
                  <button
                    type="button"
                    onClick={() => open(icon.id)}
                    className="group flex w-28 flex-col items-center gap-1.5 rounded-lg p-2 text-center focus-visible:bg-white/10 hover:bg-white/10"
                  >
                    {icon.kind === "file" ? (
                      <FileIcon label={icon.tag} className="h-14 drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)] transition group-hover:-translate-y-0.5" />
                    ) : (
                      <FolderIcon color={icon.color} className="h-12 drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)] transition group-hover:-translate-y-0.5" />
                    )}
                    <span className="rounded bg-ink/70 px-1.5 py-0.5 font-mono text-xs text-paper group-focus-visible:bg-accent group-focus-visible:text-ink">
                      {icon.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="pointer-events-none absolute bottom-8 right-10 z-0 max-w-xl text-right text-paper">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">{profile.role}</p>
            <h1 className="mt-2 text-5xl font-bold leading-[1.05] tracking-tight lg:text-6xl">{profile.name}</h1>
            <p className="mt-3 text-lg text-paper/75">{profile.tagline}</p>
          </div>

          <AnimatePresence>
            {windows.map((w, i) => {
              const win = renderWindow(w.id);
              if (!win) return null;
              return (
                <Window
                  key={w.id}
                  id={w.id}
                  title={win.title}
                  x={w.x}
                  y={w.y}
                  width={widthFor(w.id)}
                  z={10 + i}
                  active={i === windows.length - 1}
                  constraintsRef={areaRef}
                  onClose={() => close(w.id)}
                  onFocus={() => focus(w.id)}
                >
                  {win.body}
                </Window>
              );
            })}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
