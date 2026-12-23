"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { track, countWhatsApp } from "@/lib/analytics";
import { ContactForm } from "@/components/pages/ContactForm";

/** Floating contact buttons on every page, always visible: WhatsApp, call, email and a quick message form. */
export function ContactDock() {
  const pathname = usePathname();
  const [form, setForm] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => { setForm(false); }, [pathname]);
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
  const tel = site.phone ? `tel:${site.phone}` : "";
  const mail = `mailto:${site.email}?subject=${encodeURIComponent("SEO enquiry from bestseocompany.us")}`;

  return (
    <>
      <nav className="cdock" aria-label="Contact us">
        {wa && (
          <a className="cdock-btn wa" href={wa} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" onClick={() => countWhatsApp("floating_dock")}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.1Z"/></svg>
            <span className="cdock-tip">WhatsApp</span>
          </a>
        )}
        {tel && (
          <a className="cdock-btn tl" href={tel} aria-label={`Call us at ${site.phoneDisplay}`} onClick={() => track("contact_click", { method: "phone", placement: "floating_dock" })}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg>
            <span className="cdock-tip">Call us</span>
          </a>
        )}
        <a className="cdock-btn em" href={mail} aria-label={`Email ${site.email}`} onClick={() => track("contact_click", { method: "email" })}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" d="M3 5h18v14H3z M3 6l9 7 9-7"/></svg>
          <span className="cdock-tip">Email us</span>
        </a>
        <button type="button" className="cdock-btn fm" aria-label="Send a message" onClick={() => { setForm(true); track("contact_click", { method: "form" }); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" d="M4 4h16v12H8l-4 4z"/></svg>
          <span className="cdock-tip">Send a message</span>
        </button>
      </nav>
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
