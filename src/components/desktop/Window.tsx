"use client";

import { motion, useDragControls } from "framer-motion";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";

type Props = {
  id: string;
  title: string;
  x: number;
  y: number;
  width: number;
  z: number;
  active: boolean;
  constraintsRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  onFocus: () => void;
  children: ReactNode;
};

export function Window({ id, title, x, y, width, z, active, constraintsRef, onClose, onFocus, children }: Props) {
  const controls = useDragControls();
  const ref = useRef<HTMLElement>(null);
  const titleId = `window-${id.replace(/[^a-z0-9-]/gi, "-")}-title`;

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.section
      ref={ref}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      tabIndex={-1}
      drag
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
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.12 } }}
      transition={{ type: "spring", stiffness: 500, damping: 34 }}
      style={{ zIndex: z, left: x, top: y, width, maxHeight: `calc(100% - ${y + 16}px)` }}
      className={`absolute flex max-w-[calc(100%-2rem)] flex-col overflow-hidden rounded-xl border-2 border-ink bg-paper text-ink outline-none ${
        active ? "shadow-[8px_8px_0_rgba(0,0,0,0.55)]" : "shadow-[4px_4px_0_rgba(0,0,0,0.35)]"
      }`}
    >
      <header
        onPointerDown={(e) => controls.start(e)}
        className={`flex shrink-0 cursor-grab touch-none select-none items-center gap-3 border-b-2 border-ink px-3 py-2 active:cursor-grabbing ${
          active ? "bg-accent" : "bg-[#e6e1d6]"
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label={`Close ${title}`}
          className="flex size-5 items-center justify-center rounded-full border-2 border-ink bg-paper font-mono text-[10px] font-bold leading-none hover:bg-ink hover:text-paper"
        >
          ×
        </button>
        <h2 id={titleId} className="truncate font-mono text-sm font-bold">
          {title}
        </h2>
        <span className="ml-auto hidden gap-1 sm:flex" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-3 w-px bg-ink/40" />
          ))}
        </span>
      </header>
      <div className="overflow-y-auto p-5">{children}</div>
    </motion.section>
  );
}
