import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Credentials, FutureProject, Profile, SiteContent, Work } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, file), "utf8")) as T;
}

function readCollection<T>(dir: string): (T & { slug: string })[] {
  return fs
    .readdirSync(path.join(CONTENT_DIR, dir))
    .filter((file) => file.endsWith(".json"))
    .sort()
    .map((file) => ({
      ...readJson<T>(path.join(dir, file)),
      slug: file.replace(/^\d+-/, "").replace(/\.json$/, ""),
    }));
}

export function getProfile(): Profile {
  return readJson<Profile>("profile.json");
}

export function getContent(): SiteContent {
  return {
    profile: getProfile(),
    credentials: readJson<Credentials>("credentials.json"),
    works: readCollection<Omit<Work, "slug">>("works"),
    future: readCollection<Omit<FutureProject, "slug">>("future"),
  };
}

export function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
