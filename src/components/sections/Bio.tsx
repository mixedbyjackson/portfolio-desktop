import Image from "next/image";
import type { Profile } from "@/lib/types";

export function Bio({ profile }: { profile: Profile }) {
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4">
        {profile.photo ? (
          <Image src={profile.photo} alt={`Photo of ${profile.name}`} width={80} height={80} className="size-20 rounded-full object-cover grayscale" />
        ) : (
          <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-surface-2 font-mono text-xl text-muted ring-1 ring-line" aria-hidden="true">
            {initials}
          </div>
        )}
        <div>
          <p className="text-lg font-medium leading-tight">{profile.name}</p>
          <p className="text-sm text-muted">{profile.role}</p>
          <p className="mt-1 font-mono text-xs text-muted">{profile.location}</p>
        </div>
      </div>
      {profile.bio.map((paragraph, i) => (
        <p key={i} className="leading-relaxed text-fg/85">
          {paragraph}
        </p>
      ))}
    </div>
  );
}
