"use client";

import { useState, type FormEvent } from "react";
import type { Profile } from "@/lib/types";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

type Status = "idle" | "sending" | "sent" | "error";

export function Contact({ profile }: { profile: Profile }) {
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Enquiry from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} <${data.get("email")}>`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  async function copyEmail() {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const inputClass =
    "w-full rounded-md border-2 border-ink/80 bg-white px-3 py-2 text-ink placeholder:text-ink/40 focus:border-accent focus:outline-none";

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-ink/60">Email</p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className="text-lg font-semibold underline decoration-accent decoration-2 underline-offset-4">
            {profile.email}
          </a>
          <button type="button" onClick={copyEmail} className="rounded border border-ink/30 px-2 py-0.5 font-mono text-xs hover:bg-ink hover:text-paper">
            {copied ? "copied" : "copy"}
          </button>
        </div>
      </div>

      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-ink/60">Elsewhere</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {profile.socials.map((social) => (
            <li key={social.label}>
              <a href={social.url} target="_blank" rel="noopener noreferrer" className="block rounded-full border border-ink/20 bg-white px-3 py-1 text-sm hover:border-ink">
                {social.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-ink/60">Send a message</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Name</span>
            <input name="name" required autoComplete="name" className={inputClass} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Email</span>
            <input name="email" type="email" required autoComplete="email" className={inputClass} />
          </label>
        </div>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Message</span>
          <textarea name="message" required rows={4} placeholder="Tell me about the project, timeline and budget." className={inputClass} />
        </label>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-md border-2 border-ink bg-accent px-4 py-2 font-semibold text-ink shadow-[3px_3px_0_#141414] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send"}
          </button>
          <p role="status" className="text-sm">
            {status === "sent" && "Thanks, I'll get back to you soon."}
            {status === "error" && "Something went wrong. Please email me directly."}
          </p>
        </div>
      </form>
    </div>
  );
}
