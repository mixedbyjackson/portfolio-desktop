import type { ReactNode } from "react";

export function Label({ as: Tag = "h3", children }: { as?: "h3" | "h4" | "p"; children: ReactNode }) {
  return <Tag className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{children}</Tag>;
}
