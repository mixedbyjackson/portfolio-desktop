"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import { useCallback, useRef, useState, type ReactNode } from "react";
import type { SiteContent, Track } from "@/lib/types";
import { playSound } from "@/lib/sound";
import { FileIcon, FolderIcon } from "@/components/icons";
import { Bio } from "@/components/sections/Bio";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { FutureList } from "@/components/sections/FutureList";
import { WorkDetail } from "@/components/sections/WorkDetail";
import { WorksGrid } from "@/components/sections/WorksGrid";
import { MediaPlayer } from "@/components/media/MediaPlayer";
import { MenuBar } from "./MenuBar";
import { StatusFooter } from "./StatusFooter";
import { Window } from "./Window";

type OpenWindow = { id: string; x: number; y: number; z: number; minimized: boolean };
type PlayerState = { tracks: Track[]; index: number; title: string; key: number };

const WIDTHS: Record<string, number> = {
  bio: 520,
  credentials: 560,
  contact: 480,
  works: 620,
  future: 480,
  player: 340,
};

const widthFor = (id: string) => WIDTHS[id] ?? 580;

const ICONS = [
  { id: "bio", label: "bio.txt", kind: "file" },
  { id: "credentials", label: "credentials.txt", kind: "file" },
  { id: "contact", label: "contact.txt", kind: "file" },
  { id: "works", label: "works", kind: "folder" },
  { id: "future", label: "future-projects", kind: "folder" },
] as const;

export function Desktop({ content }: { content: SiteContent }) {
  const { profile, credentials, works, future } = content;
  const areaRef = useRef<HTMLElement>(null);
  // Render order stays stable (moving DOM nodes mid-click drops the click); stacking uses `z`.
  const [windows, setWindows] = useState<OpenWindow[]>([{ id: "bio", x: 200, y: 32, z: 1, minimized: false }]);
  const topZ = useRef(1);
  const [player, setPlayer] = useState<PlayerState | null>(null);

  const open = useCallback((id: string) => {
    playSound("open");
    setWindows((current) => {
      const existing = current.find((w) => w.id === id);
      const z = ++topZ.current;
      if (existing) return current.map((w) => (w.id === id ? { ...w, z, minimized: false } : w));

      const area = areaRef.current?.getBoundingClientRect();
      const step = current.length % 6;
      const preferredX = id === "player" ? (area ? area.width - widthFor(id) - 32 : 900) : 200 + step * 36;
      const preferredY = id === "player" ? 32 : 32 + step * 30;
      const x = area ? Math.max(16, Math.min(preferredX, area.width - widthFor(id) - 16)) : preferredX;
      const y = area ? Math.max(16, Math.min(preferredY, area.height * 0.35)) : preferredY;
      return [...current, { id, x, y, z, minimized: false }];
    });
  }, []);

  const close = useCallback((id: string) => {
    playSound("close");
    setWindows((current) => current.filter((w) => w.id !== id));
    if (id === "player") setPlayer(null);
  }, []);

  const minimize = useCallback((id: string) => {
    playSound("minimise");
    setWindows((current) => {
      return current.map((w) => (w.id === id ? { ...w, minimized: true } : w));
    });
  }, []);

  const focus = useCallback((id: string) => {
    setWindows((current) => {
      const target = current.find((w) => w.id === id);
      if (!target || target.minimized || target.z === topZ.current) return current;
      const z = ++topZ.current;
      return current.map((w) => (w.id === id ? { ...w, z } : w));
    });
  }, []);

  const playTrack = useCallback(
    (tracks: Track[], index: number, title: string) => {
      setPlayer({ tracks, index, title, key: Date.now() });
      open("player");
    },
    [open],
  );

  function titleFor(id: string) {
    switch (id) {
      case "bio":
        return "bio.txt";
      case "credentials":
        return "credentials.txt";
      case "contact":
        return "contact.txt";
      case "works":
        return "works";
      case "future":
        return "future-projects";
      case "player":
        return player ? `${player.title} — player` : "player";
      default:
        return `works/${id.slice(5)}`;
    }
  }

  function bodyFor(id: string): ReactNode {
    switch (id) {
      case "bio":
        return <Bio profile={profile} />;
      case "credentials":
        return <Credentials credentials={credentials} />;
      case "contact":
        return <Contact profile={profile} />;
      case "works":
        return <WorksGrid works={works} onOpen={(slug) => open(`work:${slug}`)} />;
      case "future":
        return <FutureList items={future} />;
      case "player":
        return player ? <MediaPlayer key={player.key} tracks={player.tracks} initialIndex={player.index} autoPlay /> : null;
      default: {
        const work = id.startsWith("work:") && works.find((w) => w.slug === id.slice(5));
        if (!work) return null;
        return <WorkDetail work={work} onPlayTrack={(i) => playTrack(work.tracks ?? [], i, work.title)} />;
      }
    }
  }

  const activeId = windows.filter((w) => !w.minimized).reduce<OpenWindow | undefined>((top, w) => (!top || w.z > top.z ? w : top), undefined)?.id;

  return (
    <MotionConfig reducedMotion="user">
      <div className="wallpaper flex h-dvh flex-col overflow-hidden">
        <MenuBar name={profile.name} onOpen={open} />
        <main
          ref={areaRef}
          className="relative flex-1 overflow-hidden"
          onKeyDown={(e) => e.key === "Escape" && activeId && close(activeId)}
        >
          <nav aria-label="Desktop" className="absolute left-4 top-3 z-0">
            <ul className="grid gap-2">
              {ICONS.map((icon) => (
                <li key={icon.id}>
                  <button
                    type="button"
                    onClick={() => open(icon.id)}
                    className="group flex w-28 flex-col items-center gap-1.5 rounded-lg p-2 text-center"
                  >
                    {icon.kind === "file" ? (
                      <FileIcon label="TXT" className="h-12 transition group-hover:-translate-y-0.5" />
                    ) : (
                      <FolderIcon className="h-11 transition group-hover:-translate-y-0.5" />
                    )}
                    <span className="rounded px-1.5 py-0.5 font-mono text-[11px] group-hover:bg-fg/10 group-focus-visible:bg-fg group-focus-visible:text-bg">
                      {icon.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="pointer-events-none absolute bottom-6 right-6 z-0 max-w-md text-right">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">{profile.role}</p>
            <h1 className="mt-2 text-4xl font-medium leading-[1.05] tracking-tight lg:text-5xl">{profile.name}</h1>
            <p className="mt-3 text-muted">{profile.tagline}</p>
          </div>

          <AnimatePresence>
            {windows.map((w) => {
              const body = bodyFor(w.id);
              if (!body) return null;
              const title = titleFor(w.id);
              return (
                <Window
                  key={w.id}
                  id={w.id}
                  title={title}
                  x={w.x}
                  y={w.y}
                  width={widthFor(w.id)}
                  z={10 + w.z}
                  active={w.id === activeId}
                  minimized={w.minimized}
                  constraintsRef={areaRef}
                  onClose={() => close(w.id)}
                  onMinimize={() => minimize(w.id)}
                  onFocus={() => focus(w.id)}
                >
                  {body}
                </Window>
              );
            })}
          </AnimatePresence>
        </main>
        <StatusFooter
          profile={profile}
          minimized={windows.filter((w) => w.minimized).map((w) => ({ id: w.id, title: titleFor(w.id) }))}
          onRestore={open}
          onContact={() => open("contact")}
        />
      </div>
    </MotionConfig>
  );
}
