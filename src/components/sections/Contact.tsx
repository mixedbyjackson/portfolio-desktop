"use client";

import { useState, type FormEvent } from "react";
import type { Profile } from "@/lib/types";
import { Label } from "./Label";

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
    "w-full rounded-md border border-line bg-bg px-3 py-2 text-fg placeholder:text-muted/70 focus:border-fg/50 focus:outline-none";

  return (
    <div className="space-y-6">
      <div>
        <Label as="p">Email</Label>
        <div className="flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className="text-lg font-medium underline decoration-line decoration-1 underline-offset-4 hover:decoration-fg">
            {profile.email}
          </a>
          <button type="button" onClick={copyEmail} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted hover:text-fg">
            {copied ? "copied" : "copy"}
          </button>
        </div>
      </div>

      <div>
        <Label as="p">Elsewhere</Label>
        <ul className="flex flex-wrap gap-2">
          {profile.socials.map((social) => (
            <li key={social.label}>
              <a href={social.url} target="_blank" rel="noopener noreferrer" className="block rounded-full border border-line px-3 py-1 text-sm text-fg/85 hover:border-fg/40 hover:text-fg">
                {social.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <Label as="p">Send a message</Label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block text-muted">Name</span>
            <input name="name" required autoComplete="name" className={inputClass} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-muted">Email</span>
            <input name="email" type="email" required autoComplete="email" className={inputClass} />
          </label>
        </div>
        <label className="block text-sm">
          <span className="mb-1 block text-muted">Message</span>
          <textarea name="message" required rows={4} placeholder="Tell me about the project, timeline and budget." className={inputClass} />
        </label>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-full bg-fg px-5 py-2 text-sm font-medium text-bg transition hover:opacity-85 disabled:opacity-50"
          >
            {status === "sending" ? "Sending…" : "Send"}
          </button>
          <p role="status" className="text-sm text-muted">
            {status === "sent" && "Thanks, I'll get back to you soon."}
            {status === "error" && "Something went wrong. Please email me directly."}
          </p>
        </div>
      </form>
    </div>
  );
}
