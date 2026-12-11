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
          <Image src={profile.photo} alt={`Photo of ${profile.name}`} width={88} height={88} className="size-22 rounded-full border-2 border-ink object-cover" />
        ) : (
          <div className="flex size-22 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-accent font-mono text-2xl font-bold text-ink" aria-hidden="true">
            {initials}
          </div>
        )}
        <div>
          <p className="text-lg font-semibold leading-tight">{profile.name}</p>
          <p className="text-sm text-ink/70">{profile.role}</p>
          <p className="mt-1 font-mono text-xs text-ink/60">{profile.location}</p>
        </div>
      </div>
      {profile.bio.map((paragraph, i) => (
        <p key={i} className="leading-relaxed text-ink/85">
          {paragraph}
        </p>
      ))}
    </div>
  );
}
