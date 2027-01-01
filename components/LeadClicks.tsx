"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * One site-wide listener for contact links, so each click sends exactly one GA4 event:
 * wa.me links send "whatsapp_click", mailto: links "email_click", tel: links "phone_click".
 * The link's data-placement (or "inline") is sent as the placement.
 */
export function LeadClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const placement = a.dataset.placement || "inline";
      if (/^https?:\/\/(api\.)?wa\.me\//i.test(href) || /^https?:\/\/api\.whatsapp\.com\//i.test(href)) track("whatsapp_click", { placement });
      else if (/^mailto:/i.test(href)) track("email_click", { placement });
      else if (/^tel:/i.test(href)) track("phone_click", { placement });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
