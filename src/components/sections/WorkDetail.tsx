import type { Work } from "@/lib/types";
import { Cover } from "@/components/Cover";
import { PlayIcon } from "@/components/icons";
import { MediaPlayer } from "@/components/media/MediaPlayer";

type Props = {
  work: Work;
  onPlayTrack?: (index: number) => void;
  headingLevel?: "h3" | "h4";
};

export function WorkDetail({ work, onPlayTrack, headingLevel = "h3" }: Props) {
  const Heading = headingLevel;
  const tracks = work.tracks ?? [];
  const sections = [
    { label: "The brief", text: work.brief },
    { label: "What I did", text: work.approach },
    { label: "The result", text: work.result },
  ];

  return (
    <div className="space-y-5">
      <Cover title={work.title} accent={work.accent} cover={work.cover} className="aspect-[16/8] rounded-lg border-2 border-ink" />
      <div>
        <p className="font-mono text-xs text-ink/60">
          {work.year} · {work.type} · {work.role}
        </p>
        <p className="mt-2 text-lg leading-snug">{work.summary}</p>
        {work.tags && work.tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {work.tags.map((tag) => (
              <li key={tag} className="rounded bg-ink/5 px-2 py-0.5 font-mono text-xs">
                #{tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      {sections.map((section) => (
        <section key={section.label}>
          <Heading className="mb-1 font-mono text-xs uppercase tracking-widest text-ink/60">{section.label}</Heading>
          <p className="leading-relaxed text-ink/85">{section.text}</p>
        </section>
      ))}

      {tracks.length > 0 && (
        <section>
          <Heading className="mb-2 font-mono text-xs uppercase tracking-widest text-ink/60">Listen</Heading>
          {onPlayTrack ? (
            <ul className="space-y-2">
              {tracks.map((track, i) => (
                <li key={track.src}>
                  <button
                    type="button"
                    onClick={() => onPlayTrack(i)}
                    className="flex w-full items-center gap-3 rounded-md border-2 border-ink bg-white px-3 py-2 text-left hover:bg-accent"
                  >
                    <PlayIcon className="size-4" />
                    <span className="font-medium">{track.title}</span>
                    <span className="ml-auto font-mono text-xs text-ink/60">open in player</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <MediaPlayer tracks={tracks} />
          )}
        </section>
      )}

      {work.video && (
        <section>
          <Heading className="mb-2 font-mono text-xs uppercase tracking-widest text-ink/60">Watch</Heading>
          <div className="aspect-video overflow-hidden rounded-lg border-2 border-ink bg-ink">
            <iframe
              src={work.video}
              title={`${work.title} video`}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="size-full"
            />
          </div>
        </section>
      )}
    </div>
  );
}
