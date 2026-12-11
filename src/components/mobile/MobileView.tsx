import type { ReactNode } from "react";
import type { SiteContent } from "@/lib/types";
import { ThemeToggle } from "@/components/controls";
import { Bio } from "@/components/sections/Bio";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { FutureList } from "@/components/sections/FutureList";
import { WorkDetail } from "@/components/sections/WorkDetail";

function Section({ id, file, title, children }: { id: string; file: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="window-shadow scroll-mt-28 overflow-hidden rounded-xl bg-surface">
      <div className="flex items-baseline justify-between gap-3 border-b border-line px-4 py-2.5">
        <h2 id={`${id}-heading`} className="font-medium">
          {title}
        </h2>
        <span className="font-mono text-[11px] text-muted">{file}</span>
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
      <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
        <div className="flex h-12 items-center justify-between px-4">
          <a href="#top" className="font-medium tracking-tight">
            {profile.name}
          </a>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <a href="#contact" className="ml-1 rounded-full bg-fg px-3.5 py-1 text-sm text-bg">
              Contact
            </a>
          </div>
        </div>
        <nav aria-label="Sections" className="flex gap-1 overflow-x-auto px-2 pb-2">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="shrink-0 rounded px-2 py-1 text-sm text-muted hover:text-fg">
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-2xl space-y-5 px-4 py-8">
        <div className="py-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">{profile.role}</p>
          <h1 className="mt-2 text-4xl font-medium leading-tight tracking-tight">{profile.name}</h1>
          <p className="mt-3 text-lg text-muted">{profile.tagline}</p>
          <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm">
            <span className="status-dot size-2 rounded-full bg-fg" aria-hidden="true" />
            {profile.availability}
          </a>
        </div>

        <Section id="about" file="bio.txt" title="About">
          <Bio profile={profile} />
        </Section>

        <Section id="works" file="works" title="Selected works">
          <div className="divide-y divide-line">
            {works.map((work) => (
              <article key={work.slug} aria-labelledby={`work-${work.slug}`} className="py-6 first:pt-0 last:pb-0">
                <h3 id={`work-${work.slug}`} className="mb-3 text-xl font-medium">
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

        <Section id="future" file="future-projects" title="Coming up">
          <FutureList items={future} />
        </Section>

        <Section id="contact" file="contact.txt" title="Contact">
          <Contact profile={profile} />
        </Section>

        <footer className="pb-6 pt-2 text-center font-mono text-[11px] text-muted">
          {profile.location} · © {new Date().getFullYear()} {profile.name}
        </footer>
      </main>
    </div>
  );
}
