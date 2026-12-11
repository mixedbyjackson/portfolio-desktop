import type { ReactNode } from "react";
import type { SiteContent } from "@/lib/types";
import { Bio } from "@/components/sections/Bio";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { FutureList } from "@/components/sections/FutureList";
import { WorkDetail } from "@/components/sections/WorkDetail";

function Section({ id, file, title, children }: { id: string; file: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-16 overflow-hidden rounded-xl border-2 border-ink bg-paper text-ink shadow-[4px_4px_0_rgba(0,0,0,0.5)]">
      <div className="flex items-baseline justify-between gap-3 border-b-2 border-ink bg-[#e6e1d6] px-4 py-2">
        <h2 id={`${id}-heading`} className="font-bold">
          {title}
        </h2>
        <span className="font-mono text-xs text-ink/60">{file}</span>
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

const NAV = [
  { href: "#about", label: "About" },
  { href: "#works", label: "Works" },
  { href: "#credentials", label: "Credentials" },
  { href: "#future", label: "Future" },
];

export function MobileView({ content }: { content: SiteContent }) {
  const { profile, credentials, works, future } = content;

  return (
    <div className="wallpaper min-h-dvh">
      <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper text-ink">
        <div className="flex h-12 items-center justify-between px-4">
          <a href="#top" className="flex items-center gap-2 font-bold">
            <span className="size-3 rounded-full border-2 border-ink bg-accent" aria-hidden="true" />
            {profile.handle}
          </a>
          <a href="#contact" className="rounded-md border-2 border-ink bg-accent px-3 py-0.5 text-sm font-semibold">
            Contact
          </a>
        </div>
        <nav aria-label="Sections" className="flex gap-1 overflow-x-auto px-2 pb-2">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="shrink-0 rounded px-2 py-1 text-sm hover:bg-ink/10">
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-2xl space-y-6 px-4 py-8">
        <div className="py-6 text-paper">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">{profile.role}</p>
          <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight">{profile.name}</h1>
          <p className="mt-3 text-lg text-paper/75">{profile.tagline}</p>
        </div>

        <Section id="about" file="bio.txt" title="About">
          <Bio profile={profile} />
        </Section>

        <Section id="works" file="works/" title="Selected works">
          <div className="divide-y-2 divide-dashed divide-ink/20">
            {works.map((work) => (
              <article key={work.slug} aria-labelledby={`work-${work.slug}`} className="py-6 first:pt-0 last:pb-0">
                <h3 id={`work-${work.slug}`} className="mb-3 text-xl font-bold">
                  {work.title}
                </h3>
                <WorkDetail work={work} headingLevel="h4" />
              </article>
            ))}
          </div>
        </Section>

        <Section id="credentials" file="credentials.txt" title="Credentials">
          <Credentials credentials={credentials} />
        </Section>

        <Section id="future" file="future-projects/" title="Coming up">
          <FutureList items={future} />
        </Section>

        <Section id="contact" file="contact.txt" title="Contact">
          <Contact profile={profile} />
        </Section>

        <footer className="pb-6 text-center font-mono text-xs text-paper/50">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </main>
    </div>
  );
}
