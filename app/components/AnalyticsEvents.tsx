"use client";

import { useEffect } from "react";
import { track } from "../lib/analytics";

/**
 * Reports taps on phone numbers and email addresses anywhere on the site, since for a contractor
 * a call is as much a lead as a form. Form submissions are reported from the thank-you page.
 */
export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("phone_click", { link_location: window.location.pathname });
      else if (href.startsWith("mailto:")) track("email_click", { link_location: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
