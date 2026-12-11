"use client";

import { useEffect, useRef, useState } from "react";
import type { Track } from "@/lib/types";
import { PauseIcon, PlayIcon, SkipIcon } from "@/components/icons";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

type Props = { tracks: Track[]; initialIndex?: number; autoPlay?: boolean };

export function MediaPlayer({ tracks, initialIndex = 0, autoPlay = false }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const shouldPlay = useRef(autoPlay);
  const [index, setIndex] = useState(initialIndex);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const track = tracks[index];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setTime(0);
    setDuration(0);
    if (shouldPlay.current) audio.play().catch(() => setPlaying(false));
  }, [index]);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      shouldPlay.current = true;
      audio.play().catch(() => setPlaying(false));
    } else {
      shouldPlay.current = false;
      audio.pause();
    }
  }

  function go(next: number) {
    shouldPlay.current = playing || shouldPlay.current;
    setIndex((next + tracks.length) % tracks.length);
  }

  if (!track) return null;

  return (
    <div className="overflow-hidden rounded-lg border-2 border-ink bg-ink text-paper">
      <audio
        ref={audioRef}
        src={track.src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => (index < tracks.length - 1 ? go(index + 1) : (shouldPlay.current = false))}
      />
      <div className="flex items-center gap-3 p-3">
        <div className={`eq flex h-8 items-end gap-[3px] ${playing ? "is-playing" : ""}`} aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="eq-bar w-1 rounded-sm bg-accent" style={{ animationDelay: `${i * -0.17}s` }} />
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-mono text-sm" aria-live="polite">
            {track.title}
          </p>
          <p className="font-mono text-[11px] text-paper/60">
            {formatTime(time)} / {formatTime(duration)}
          </p>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={duration || 0}
        step={0.1}
        value={time}
        onChange={(e) => {
          const value = Number(e.target.value);
          if (audioRef.current) audioRef.current.currentTime = value;
          setTime(value);
        }}
        aria-label="Seek"
        className="player-range block w-full"
        style={{ "--progress": `${duration ? (time / duration) * 100 : 0}%` } as React.CSSProperties}
      />
      <div className="flex items-center justify-center gap-2 p-2">
        <button type="button" onClick={() => go(index - 1)} disabled={tracks.length < 2} aria-label="Previous track" className="rounded p-2 hover:bg-paper/10 disabled:opacity-30">
          <SkipIcon back className="size-4" />
        </button>
        <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="rounded-full bg-accent p-3 text-ink hover:brightness-110">
          {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
        </button>
        <button type="button" onClick={() => go(index + 1)} disabled={tracks.length < 2} aria-label="Next track" className="rounded p-2 hover:bg-paper/10 disabled:opacity-30">
          <SkipIcon className="size-4" />
        </button>
      </div>
      {tracks.length > 1 && (
        <ol className="border-t border-paper/15 py-1">
          {tracks.map((t, i) => (
            <li key={t.src}>
              <button
                type="button"
                onClick={() => {
                  shouldPlay.current = true;
                  if (i === index) audioRef.current?.play().catch(() => setPlaying(false));
                  else setIndex(i);
                }}
                aria-current={i === index ? "true" : undefined}
                className={`flex w-full gap-3 px-3 py-1.5 text-left font-mono text-xs hover:bg-paper/10 ${i === index ? "text-accent" : "text-paper/80"}`}
              >
                <span className="w-4 text-paper/40">{i + 1}</span>
                <span className="truncate">{t.title}</span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
