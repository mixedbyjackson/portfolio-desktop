"use client";

import { motion, useDragControls, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode, type RefObject } from "react";

type Props = {
  id: string;
  title: string;
  x: number;
  y: number;
  width: number;
  z: number;
  active: boolean;
  minimized: boolean;
  constraintsRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  children: ReactNode;
};

const MIN_WIDTH = 300;
const MIN_HEIGHT = 180;
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

function ControlButton({ label, glyph, onClick }: { label: string; glyph: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      onPointerDown={(e) => e.stopPropagation()}
      aria-label={label}
      title={label}
      className="flex size-3 items-center justify-center rounded-full bg-fg/20 font-mono text-[9px] leading-none text-transparent transition group-hover/controls:bg-fg/70 group-hover/controls:text-bg focus-visible:bg-fg/70 focus-visible:text-bg"
    >
      {glyph}
    </button>
  );
}

export function Window({ id, title, x, y, width, z, active, minimized, constraintsRef, onClose, onMinimize, onFocus, children }: Props) {
  const controls = useDragControls();
  const ref = useRef<HTMLElement>(null);
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const savedOffset = useRef({ x: 0, y: 0 });
  const [size, setSize] = useState<{ w: number; h: number | null }>({ w: width, h: null });
  const [maximized, setMaximized] = useState(false);
  const titleId = `window-${id.replace(/[^a-z0-9-]/gi, "-")}-title`;

  useEffect(() => {
    if (!minimized) ref.current?.focus({ preventScroll: true });
  }, [minimized]);

  function toggleMaximized() {
    if (maximized) {
      dragX.set(savedOffset.current.x);
      dragY.set(savedOffset.current.y);
    } else {
      savedOffset.current = { x: dragX.get(), y: dragY.get() };
      dragX.set(0);
      dragY.set(0);
    }
    setMaximized(!maximized);
  }

  function startResize(event: ReactPointerEvent) {
    event.preventDefault();
    event.stopPropagation();
    const el = ref.current;
    if (!el) return;
    // Capture keeps move/up events coming even when the pointer is over an iframe (video embeds).
    event.currentTarget.setPointerCapture(event.pointerId);
    const rect = el.getBoundingClientRect();
    const area = constraintsRef.current?.getBoundingClientRect();
    const start = { x: event.clientX, y: event.clientY };
    const maxW = area ? area.right - rect.left - 8 : Infinity;
    const maxH = area ? area.bottom - rect.top - 8 : Infinity;

    const move = (e: PointerEvent) =>
      setSize({
        w: clamp(rect.width + e.clientX - start.x, MIN_WIDTH, maxW),
        h: clamp(rect.height + e.clientY - start.y, MIN_HEIGHT, maxH),
      });
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
  }

  const frame = maximized
    ? { left: 8, top: 8, width: "calc(100% - 16px)", height: "calc(100% - 16px)" }
    : {
        left: x,
        top: y,
        width: size.w,
        height: size.h ?? undefined,
        maxHeight: size.h ? undefined : `calc(100% - ${y + 16}px)`,
      };

  return (
    <motion.section
      ref={ref}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      aria-hidden={minimized || undefined}
      inert={minimized}
      tabIndex={-1}
      drag={!maximized}
      dragListener={false}
      dragControls={controls}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={constraintsRef}
      onPointerDown={onFocus}
      onFocus={onFocus}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onClose();
        }
      }}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={minimized ? { opacity: 0, scale: 0.94, transitionEnd: { visibility: "hidden" } } : { opacity: 1, scale: 1, visibility: "visible" }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.12 } }}
      transition={{ type: "spring", stiffness: 500, damping: 36 }}
      style={{ zIndex: z, x: dragX, y: dragY, ...frame }}
      className={`window-shadow absolute flex max-w-[calc(100%-1rem)] flex-col overflow-hidden rounded-xl bg-surface text-fg outline-none transition-[filter] ${
        active ? "" : "brightness-[0.97]"
      }`}
    >
      <header
        onPointerDown={(e) => !maximized && controls.start(e)}
        onDoubleClick={toggleMaximized}
        className={`relative flex h-10 shrink-0 touch-none select-none items-center border-b border-line px-3.5 ${maximized ? "" : "cursor-grab active:cursor-grabbing"}`}
      >
        <div className="group/controls flex items-center gap-2">
          <ControlButton label={`Close ${title}`} glyph="×" onClick={onClose} />
          <ControlButton label={`Minimise ${title}`} glyph="–" onClick={onMinimize} />
          <ControlButton label={maximized ? `Restore ${title}` : `Expand ${title}`} glyph="+" onClick={toggleMaximized} />
        </div>
        <h2 id={titleId} className={`absolute inset-x-24 truncate text-center font-mono text-xs ${active ? "text-fg" : "text-muted"}`}>
          {title}
        </h2>
      </header>
      <div className="flex-1 overflow-y-auto p-5">{children}</div>
      {!maximized && (
        <div onPointerDown={startResize} className="absolute bottom-0 right-0 size-4 cursor-nwse-resize touch-none text-muted/60" aria-hidden="true">
          <svg viewBox="0 0 16 16" className="size-full">
            <path d="M14 7 7 14M14 11l-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </motion.section>
  );
}
