import Image from "next/image";

function hash(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) >>> 0;
  return h;
}

type CoverProps = { title: string; cover: string | null; className?: string; sizes?: string };

export function Cover({ title, cover, className = "", sizes = "(min-width: 768px) 600px, 100vw" }: CoverProps) {
  if (cover) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={cover} alt={`Cover for ${title}`} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }

  const seed = hash(title);
  const bars = Array.from({ length: 48 }, (_, i) => 12 + (((seed >> (i % 24)) + i * 7) % 80));

  return (
    <div className={`relative flex items-center overflow-hidden bg-surface-2 ${className}`} aria-hidden="true">
      <div className="flex h-1/2 w-full items-center gap-[2px] px-5">
        {bars.map((height, i) => (
          <span key={i} className="flex-1 rounded-full bg-fg/35" style={{ height: `${height}%` }} />
        ))}
      </div>
    </div>
  );
}
