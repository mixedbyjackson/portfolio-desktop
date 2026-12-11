type IconProps = { className?: string };

export function FileIcon({ className, label }: IconProps & { label: string }) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true">
      <path d="M5 2h27l12 12v38a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" fill="var(--surface-2)" stroke="var(--muted)" strokeWidth="1.5" />
      <path d="M32 2v10a2 2 0 0 0 2 2h10" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M11 24h22M11 30h26M11 36h18" stroke="var(--muted)" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
      <text x="24" y="49" textAnchor="middle" fontSize="7" fontFamily="var(--font-geist-mono), monospace" fill="var(--muted)">
        {label}
      </text>
    </svg>
  );
}

export function FolderIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 56 46" className={className} aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h15l5 5h26a2 2 0 0 1 2 2v29a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" fill="var(--surface-2)" stroke="var(--muted)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M3 16h50" stroke="var(--muted)" strokeWidth="1.5" />
    </svg>
  );
}

export function PlayIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path d="M4 2.5v11l9-5.5-9-5.5Z" fill="currentColor" />
    </svg>
  );
}

export function PauseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path d="M4 2h3v12H4zM9 2h3v12H9z" fill="currentColor" />
    </svg>
  );
}

export function SkipIcon({ className, back }: IconProps & { back?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M3 2.5v11l7-5.5-7-5.5ZM11 2h2v12h-2z" fill="currentColor" />
    </svg>
  );
}

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function SoundIcon({ className, on }: IconProps & { on: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" {...stroke}>
      <path d="M3 8v4h3l4 3V5L6 8H3Z" />
      {on ? <path d="M13 7.5a3.5 3.5 0 0 1 0 5M15 5.5a6.5 6.5 0 0 1 0 9" /> : <path d="m13.5 8 4 4m0-4-4 4" />}
    </svg>
  );
}

export function ThemeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" {...stroke}>
      <circle cx="10" cy="10" r="6.5" />
      <path d="M10 3.5a6.5 6.5 0 0 1 0 13Z" fill="currentColor" />
    </svg>
  );
}
