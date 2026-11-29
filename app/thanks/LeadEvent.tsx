"use client";

import { useEffect } from "react";

// Which lead form sent the visitor here. Set per form in Jobber's redirect, e.g. /thanks?form=snow
const forms: Record<string, string> = {
  snow: "Residential snow removal",
  "commercial-snow": "Commercial snow removal",
  commercial: "Commercial grounds maintenance",
  landscaping: "Landscaping",
  spring: "Spring cleanup",
  irrigation: "Irrigation",
};

/**
 * Tells Google Tag Manager a lead form was submitted. Fires once per visit to the thank-you page
 * (a refresh or the back button doesn't count again). Use the "generate_lead" event as the
 * conversion trigger in Tag Manager.
 */
export default function LeadEvent() {
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("form") ?? "";
    const stamp = `lead:${key}`;
    try {
      if (sessionStorage.getItem(stamp)) return;
      sessionStorage.setItem(stamp, "1");
    } catch {
      // Private browsing: still record the lead.
    }
    const w = window as typeof window & { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event: "generate_lead", lead_form: key || "unspecified", lead_service: forms[key] ?? "General" });
  }, []);

  return null;
}
