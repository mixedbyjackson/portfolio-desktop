export type Social = { label: string; url: string };

export type Profile = {
  name: string;
  handle: string;
  role: string;
  tagline: string;
  location: string;
  timezone: string;
  availability: string;
  bio: string[];
  photo: string | null;
  email: string;
  socials: Social[];
};

export type Credentials = {
  timeline: { period: string; role: string; organisation: string; detail?: string }[];
  qualifications: { title: string; institution: string; year: string }[];
  studios: string[];
  clients: string[];
};

export type Track = { title: string; src: string };

export type Work = {
  slug: string;
  title: string;
  year: string;
  type: string;
  role: string;
  cover: string | null;
  summary: string;
  brief: string;
  approach: string;
  result: string;
  tags?: string[];
  tracks?: Track[];
  video?: string;
};

export type FutureProject = {
  slug: string;
  title: string;
  status: string;
  eta: string;
  description: string;
};

export type SiteContent = {
  profile: Profile;
  credentials: Credentials;
  works: Work[];
  future: FutureProject[];
};
