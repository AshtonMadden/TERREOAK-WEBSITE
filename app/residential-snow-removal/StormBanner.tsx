"use client";

import { useEffect, useState } from "react";

/**
 * Notices shown at the top of the snow page, in this order. Edit the text here when it changes.
 * Each one hides itself after its `expires` time so an old notice never lingers; set `active`
 * to false to take one down sooner. "warning" notices are amber, "info" notices are green.
 */
export const notices: {
  id: string;
  kind: "warning" | "info";
  active: boolean;
  expires: string;
  title: string;
  text: string;
  link?: { label: string; href: string };
}[] = [
  {
    id: "storm-dec-2026",
    kind: "warning",
    active: true,
    /** Stops showing at the end of Tuesday, December 22, 2026, Calgary time. */
    expires: "2026-12-23T07:00:00Z",
    title: "Snowfall warning",
    text: "We’re expecting 20 to 30 cm of snow within the next 48 hours. Drive with caution and avoid going out unless necessary.",
  },
  {
    id: "fully-booked-2026",
    kind: "info",
    active: true,
    /** Stops showing at the end of the 2026–2027 season, April 30, 2027, Calgary time. */
    expires: "2027-05-01T06:00:00Z",
    title: "Fully booked for this snow season",
    text: "We have no residential spots left this winter. Want one for next year? Reach out and we’ll save you a spot.",
    link: { label: "Join the waitlist for next year", href: "#seasonal-form" },
  },
];

export default function StormBanner() {
  const [expired, setExpired] = useState<string[]>([]);

  useEffect(() => {
    // The visitor's clock is only known in the browser, so the expiry check runs after load.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setExpired(notices.filter((notice) => Date.now() > Date.parse(notice.expires)).map((notice) => notice.id));
  }, []);

  const showing = notices.filter((notice) => notice.active && !expired.includes(notice.id));
  if (showing.length === 0) return null;

  return (
    <div className="mb-6 grid gap-3 md:mb-8">
      {showing.map((notice) => {
        const warning = notice.kind === "warning";
        return (
          <div
            key={notice.id}
            role={warning ? "alert" : "status"}
            className={`to-storm flex flex-col gap-x-5 gap-y-3 rounded-[22px] px-5 py-4 md:flex-row md:items-center md:rounded-full md:px-7 md:py-3 ${
              warning ? "bg-[#f5c542] text-[#1d1f21]" : "bg-brand text-brand-deep"
            }`}
          >
            <p className="flex items-start gap-3 text-[1.02rem] leading-snug md:items-center">
              <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0 md:mt-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {warning ? (
                  <>
                    <path d="M12 3 2.5 20h19L12 3Z" />
                    <path d="M12 10v4.5M12 17.2v.3" />
                  </>
                ) : (
                  <>
                    <circle cx="12" cy="12" r="9.5" />
                    <path d="M12 11v6M12 7.3v.3" />
                  </>
                )}
              </svg>
              <span>
                <strong className="font-bold uppercase tracking-wide">{notice.title}.</strong> {notice.text}
              </span>
            </p>
            {notice.link && (
              <a href={notice.link.href} className="to-focus shrink-0 font-bold underline underline-offset-4 md:ml-auto">
                {notice.link.label}
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
}
