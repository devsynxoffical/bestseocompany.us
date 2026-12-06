"use client";

import { webmcp } from "@/lib/webmcp";
import { useState } from "react";
import { submitLead } from "@/lib/lead";

export function ContactForm({ idp = "c" }: { idp?: string }) {
  const [f, setF] = useState({ name: "", email: "", website: "", message: "" });
  const [trap, setTrap] = useState("");
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim()) return setNote("Tell us your name.");
    if (!/.+@.+\..+/.test(f.email)) return setNote("Enter a valid email address.");
    if (f.message.trim().length < 10) return setNote("Add a short message so we know how to help.");
    setBusy(true);
    const err = trap ? null : await submitLead({ type: "contact", ...f });
    setBusy(false);
    if (err) return setNote(err);
    setDone(true);
    setNote("Thanks. A strategist will reply by email within one business day.");
  };

  return (
    <form className="rform" onSubmit={onSubmit} noValidate {...webmcp("contact_best_seo_company", "Send a message to Best SEO Company. Needs the person name, email and a short message; website is optional. The team replies by email within one business day.")}>
      <div className="rform-2">
        <div className="rform-row"><label htmlFor={`${idp}-name`}>Name</label><input id={`${idp}-name`} autoComplete="name" value={f.name} onChange={set("name")} disabled={done} /></div>
        <div className="rform-row"><label htmlFor={`${idp}-email`}>Email</label><input id={`${idp}-email`} type="email" autoComplete="email" value={f.email} onChange={set("email")} disabled={done} /></div>
      </div>
      <div className="rform-row"><label htmlFor={`${idp}-site`}>Website <small>(optional)</small></label><input id={`${idp}-site`} inputMode="url" placeholder="yourwebsite.com" value={f.website} onChange={set("website")} disabled={done} /></div>
      <div className="rform-row"><label htmlFor={`${idp}-msg`}>How can we help?</label><textarea id={`${idp}-msg`} rows={5} placeholder="Tell us about your business, your goals and any deadlines." value={f.message} onChange={set("message")} disabled={done} /></div>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} name="company_url" />
      <button className="btn red" type="submit" disabled={busy || done}>{done ? "Message sent ✓" : busy ? "Sending…" : "Send message"} {!done && <span className="arrow" aria-hidden="true">↗</span>}</button>
      {note && <p className="lead-note" role="status">{note}</p>}
    </form>
  );
}
