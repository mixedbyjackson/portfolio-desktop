import type { Work } from "@/lib/types";
import { Cover } from "@/components/Cover";
import { PlayIcon } from "@/components/icons";
import { MediaPlayer } from "@/components/media/MediaPlayer";
import { Label } from "./Label";

type Props = {
  work: Work;
  onPlayTrack?: (index: number) => void;
  headingLevel?: "h3" | "h4";
};

export function WorkDetail({ work, onPlayTrack, headingLevel = "h3" }: Props) {
  const tracks = work.tracks ?? [];
  const sections = [
    { label: "The brief", text: work.brief },
    { label: "What I did", text: work.approach },
    { label: "The result", text: work.result },
  ];

  return (
    <div className="space-y-6">
      <Cover title={work.title} cover={work.cover} className="aspect-[16/7] rounded-lg" />
      <div>
        <p className="font-mono text-xs text-muted">
          {work.year} · {work.type} · {work.role}
        </p>
        <p className="mt-2 text-lg leading-snug">{work.summary}</p>
        {work.tags && work.tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {work.tags.map((tag) => (
              <li key={tag} className="rounded bg-fg/5 px-2 py-0.5 font-mono text-xs text-muted">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      {sections.map((section) => (
        <section key={section.label}>
          <Label as={headingLevel}>{section.label}</Label>
          <p className="leading-relaxed text-fg/85">{section.text}</p>
        </section>
      ))}

      {tracks.length > 0 && (
        <section>
          <Label as={headingLevel}>Listen</Label>
          {onPlayTrack ? (
            <ul className="divide-y divide-line rounded-lg border border-line">
              {tracks.map((track, i) => (
                <li key={track.src}>
                  <button type="button" onClick={() => onPlayTrack(i)} className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition hover:bg-fg/5">
                    <span className="flex size-7 items-center justify-center rounded-full bg-fg text-bg">
                      <PlayIcon className="size-3" />
                    </span>
                    <span className="text-sm">{track.title}</span>
                    <span className="ml-auto font-mono text-[11px] text-muted">open in player</span>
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
          <Label as={headingLevel}>Watch</Label>
          <div className="aspect-video overflow-hidden rounded-lg bg-black">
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
