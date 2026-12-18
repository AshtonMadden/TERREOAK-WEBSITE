// One place for the events the site reports. Each event goes two ways:
// to Google Tag Manager (which handles ad conversions) and straight to Google Analytics.

const GA_ID = "G-9038MTNX12";

type Params = Record<string, string | number | boolean>;
type TrackingWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

/** Report an event, e.g. track("phone_click", { link_location: "/contact" }). */
export function track(name: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as TrackingWindow;

  // Tag Manager listens for these.
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: name, ...params });

  // Analytics loads after the page is idle, so wait for it (up to 15 seconds) before sending.
  let tries = 0;
  const send = () => {
    if (typeof w.gtag === "function") {
      w.gtag("event", name, { ...params, send_to: GA_ID });
    } else if (tries++ < 30) {
      window.setTimeout(send, 500);
    }
  };
  send();
}
