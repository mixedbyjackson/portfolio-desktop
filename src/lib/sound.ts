"use client";

import { useSyncExternalStore } from "react";

type SoundName = "open" | "close" | "minimise" | "click";

const STORAGE_KEY = "ui-sound";
const listeners = new Set<() => void>();
let enabled: boolean | null = null;
let ctx: AudioContext | null = null;

function read() {
  if (enabled === null) {
    try {
      enabled = localStorage.getItem(STORAGE_KEY) === "on";
    } catch {
      enabled = false;
    }
  }
  return enabled;
}

export function setSoundEnabled(value: boolean) {
  enabled = value;
  try {
    localStorage.setItem(STORAGE_KEY, value ? "on" : "off");
  } catch {}
  listeners.forEach((listener) => listener());
  if (value) playSound("click");
}

export function useSoundEnabled() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    read,
    () => false,
  );
}

const SOUNDS: Record<SoundName, { from: number; to: number; length: number; type: OscillatorType }> = {
  open: { from: 520, to: 880, length: 0.09, type: "sine" },
  close: { from: 700, to: 360, length: 0.09, type: "sine" },
  minimise: { from: 620, to: 420, length: 0.07, type: "triangle" },
  click: { from: 1400, to: 1100, length: 0.03, type: "square" },
};

export function playSound(name: SoundName) {
  if (!read() || typeof window === "undefined") return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const { from, to, length, type } = SOUNDS[name];
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, now);
    osc.frequency.exponentialRampToValueAtTime(to, now + length);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(type === "square" ? 0.015 : 0.05, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + length + 0.02);
  } catch {}
}
