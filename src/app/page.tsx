import { Desktop } from "@/components/desktop/Desktop";
import { MobileView } from "@/components/mobile/MobileView";
import { getContent, siteUrl } from "@/lib/content";

export default function Home() {
  const content = getContent();
  const { profile } = content;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.handle,
    jobTitle: profile.role,
    description: profile.tagline,
    email: `mailto:${profile.email}`,
    url: siteUrl(),
    sameAs: profile.socials.map((s) => s.url),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="hidden md:block">
        <Desktop content={content} />
      </div>
      <div className="md:hidden">
        <MobileView content={content} />
      </div>
    </>
  );
}
