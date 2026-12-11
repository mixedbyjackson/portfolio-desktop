# portfolio-desktop

A personal portfolio styled as a desktop: each part of the profile is a file or folder (`bio.txt`, `credentials.txt`, `contact.txt`, `works/`, `future-projects/`) that opens in a draggable window. Tracks open in a small media-player window. On phones the desktop becomes a plain vertical list of the same sections.

Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

## Editing content

All content lives in `content/`. No code changes are needed.

| File | What it controls |
| --- | --- |
| `content/profile.json` | Name, role, tagline, location, `timezone` (IANA name for the footer clock, e.g. `Africa/Harare`), `availability`, bio, photo, email, socials |
| `content/credentials.json` | Roles timeline, qualifications, studios, clients |
| `content/works/*.json` | One file per project (case study, tracks, video) |
| `content/future/*.json` | One file per upcoming project |

**Add a project:** copy one of the files in `content/works/`, rename it (the number prefix sets the order, e.g. `05-new-record.json`) and edit it. The rest of the filename becomes the project's slug.

Work fields: `title`, `year`, `type`, `role`, `cover` (image path or URL, or `null` for a generated waveform), `summary`, `brief`, `approach`, `result`, optional `tags`, `tracks` (`[{ "title", "src" }]`) and `video` (an embed URL, e.g. `https://www.youtube-nocookie.com/embed/<id>`).

**Images:** put them in `public/` (e.g. `public/works/midnight.jpg` → `"cover": "/works/midnight.jpg"`), or use a `*.r2.dev` URL. For other image hosts, add them to `images.remotePatterns` in `next.config.ts`.

## Audio

Don't commit audio to the repo. Upload tracks to Cloudflare R2 (or similar), enable public access or a custom domain on the bucket, and use the public URL as the track `src`. The sample tracks currently point to SoundHelix demo files.

## Contact form

Create a form at [Formspree](https://formspree.io) and set `NEXT_PUBLIC_FORMSPREE_ID`. Without it, the form opens the visitor's email app with the message pre-filled.

## Deploy

Import the repo into [Vercel](https://vercel.com/new), set `NEXT_PUBLIC_SITE_URL` (your domain) and `NEXT_PUBLIC_FORMSPREE_ID`, then add your domain under Project → Settings → Domains.
