"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { track } from "@/lib/analytics";
import { ContactForm } from "@/components/pages/ContactForm";

/** Floating contact options on every page: WhatsApp, email and a quick message form. All go to site.email. */
export function ContactDock() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); setForm(false); }, [pathname]);
  useEffect(() => {
    if (!form) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setForm(false); };
    document.addEventListener("keydown", onKey);
    panel.current?.querySelector<HTMLInputElement>("input")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [form]);

  const wa = site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Best SEO Company, I'd like to talk about SEO for my business.")}`
    : "";
  const mail = `mailto:${site.email}?subject=${encodeURIComponent("SEO enquiry from bestseocompany.us")}`;

  return (
    <>
      <div className={`cdock${open ? " open" : ""}`}>
        <div className="cdock-list" id="cdock-list" hidden={!open}>
          {wa && (
            <a className="cdock-btn wa" href={wa} target="_blank" rel="noopener" onClick={() => track("contact_click", { method: "whatsapp" })}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.1Z"/></svg>
              <span>WhatsApp</span>
            </a>
          )}
          <a className="cdock-btn em" href={mail} onClick={() => track("contact_click", { method: "email" })}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" d="M3 5h18v14H3z M3 6l9 7 9-7"/></svg>
            <span>Email us</span>
          </a>
          <button type="button" className="cdock-btn fm" onClick={() => { setForm(true); setOpen(false); track("contact_click", { method: "form" }); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" d="M4 4h16v12H8l-4 4z"/></svg>
            <span>Send a message</span>
          </button>
        </div>
        <button type="button" className="cdock-toggle" aria-expanded={open} aria-controls="cdock-list" aria-label={open ? "Close contact options" : "Contact us"} onClick={() => setOpen(!open)}>
          {open ? <span aria-hidden="true">×</span> : <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h16v12H8l-4 4z"/></svg>}
        </button>
      </div>
      {form && (
        <div className="cdock-modal" role="dialog" aria-modal="true" aria-labelledby="cdock-h" onClick={(e) => { if (e.target === e.currentTarget) setForm(false); }}>
          <div className="cdock-panel" ref={panel}>
            <button type="button" className="cdock-x" aria-label="Close" onClick={() => setForm(false)}>×</button>
            <p className="cdock-h" id="cdock-h">Send us a message</p>
            <p className="cdock-sub">Goes straight to {site.email}. We reply by email within one business day.</p>
            <ContactForm idp="dock" />
          </div>
        </div>
      )}
    </>
  );
}
