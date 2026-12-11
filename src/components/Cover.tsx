import Image from "next/image";

function hash(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) >>> 0;
  return h;
}

type CoverProps = { title: string; accent: string; cover: string | null; className?: string; sizes?: string };

export function Cover({ title, accent, cover, className = "", sizes = "(min-width: 768px) 600px, 100vw" }: CoverProps) {
  if (cover) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={cover} alt={`Cover for ${title}`} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }

  const seed = hash(title);
  const bars = Array.from({ length: 32 }, (_, i) => 20 + (((seed >> (i % 24)) + i * 7) % 70));

  return (
    <div
      className={`relative flex items-end overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${accent} 0%, #141414 120%)` }}
      aria-hidden="true"
    >
      <div className="flex h-2/3 w-full items-end gap-[3px] px-4 pb-4 opacity-70">
        {bars.map((height, i) => (
          <span key={i} className="flex-1 rounded-sm bg-white/80" style={{ height: `${height}%` }} />
        ))}
      </div>
    </div>
  );
}
