type IconProps = { className?: string };

export function FileIcon({ className, label }: IconProps & { label: string }) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true">
      <path d="M4 2h28l12 12v38a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" fill="#f4f1ea" stroke="#141414" strokeWidth="2" />
      <path d="M32 2v10a2 2 0 0 0 2 2h10" fill="#dcd6c8" stroke="#141414" strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 26h24M10 32h28M10 38h20" stroke="#8a8476" strokeWidth="2" strokeLinecap="round" />
      <text x="24" y="50" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill="#141414">
        {label}
      </text>
    </svg>
  );
}

export function FolderIcon({ className, color = "#ff6b35" }: IconProps & { color?: string }) {
  return (
    <svg viewBox="0 0 56 48" className={className} aria-hidden="true">
      <path d="M2 8a2 2 0 0 1 2-2h16l5 5h27a2 2 0 0 1 2 2v31a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8Z" fill={color} stroke="#141414" strokeWidth="2" strokeLinejoin="round" />
      <path d="M2 17h52" stroke="#141414" strokeWidth="2" />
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
