"use client";

import { useEffect, useState } from "react";

/**
 * Christmas decorations for the whole site: a string of lights under the header and a snowy
 * tree scene above the footer. They only appear during the holiday season (set below) and
 * disappear by themselves afterwards. Flat colours, decorative only, hidden from screen readers.
 * Add ?holiday to any address to preview them out of season.
 */

/** First and last day the decorations show each year, as [month, day]. Runs across New Year. */
const SEASON_START: [number, number] = [11, 15];
const SEASON_END: [number, number] = [1, 6];

const inSeason = (date: Date) => {
  const value = (date.getMonth() + 1) * 100 + date.getDate();
  return value >= SEASON_START[0] * 100 + SEASON_START[1] || value <= SEASON_END[0] * 100 + SEASON_END[1];
};

function useHoliday() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const preview = new URLSearchParams(window.location.search).has("holiday");
    // The date is only known in the browser, so this has to run after the page loads.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShow(preview || inSeason(new Date()));
  }, []);
  return show;
}

/** A string of lights hanging along the bottom edge of the header. */
export function HolidayLights() {
  const show = useHoliday();
  if (!show) return null;
  return (
    <div className="to-lights" aria-hidden="true">
      <span />
      <span />
    </div>
  );
}

const bulbs = [
  [150, 172, "#f5c542"],
  [183, 196, "#d94c4c"],
  [128, 214, "#ffffff"],
  [166, 232, "#ccea8d"],
  [203, 250, "#f5c542"],
  [112, 262, "#d94c4c"],
  [150, 276, "#ffffff"],
  [190, 290, "#ccea8d"],
  [222, 300, "#d94c4c"],
  [98, 304, "#f5c542"],
  [135, 318, "#ccea8d"],
  [176, 326, "#d94c4c"],
] as const;

/** A decorated tree in a snowbank with two small trees and presents, sitting on top of the footer. */
export function HolidayScene() {
  const show = useHoliday();
  if (!show) return null;
  return (
    <div className="relative -mb-px overflow-hidden bg-[#26282b]" aria-hidden="true">
      <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" className="block h-[230px] w-full md:h-[340px]">
        {/* distant snowbank */}
        <path d="M0 400V318C180 268 330 330 520 296C700 264 860 320 1040 288C1200 262 1320 306 1440 276V400Z" fill="#cfd8dc" />

        {/* small trees */}
        <g transform="translate(1010 150) scale(0.62)">
          <rect x="142" y="300" width="20" height="40" fill="#5a4030" />
          <path d="M152 60 232 190H72Z" fill="#019587" />
          <path d="M152 130 252 270H52Z" fill="#005148" />
          <path d="M152 60 180 106C166 98 138 98 124 106Z" fill="#ffffff" />
        </g>
        <g transform="translate(300 190) scale(0.5)">
          <rect x="142" y="300" width="20" height="40" fill="#5a4030" />
          <path d="M152 60 232 190H72Z" fill="#019587" />
          <path d="M152 130 252 270H52Z" fill="#005148" />
          <path d="M152 60 180 106C166 98 138 98 124 106Z" fill="#ffffff" />
        </g>

        {/* the tree */}
        <g transform="translate(560 0)">
          <rect x="146" y="330" width="28" height="44" fill="#5a4030" />
          <path d="M160 96 222 196H98Z" fill="#019587" />
          <path d="M160 150 244 262H76Z" fill="#005148" />
          <path d="M160 212 266 340H54Z" fill="#019587" />
          {/* snow resting on each tier */}
          <path d="M160 96 184 134C172 128 148 128 136 134Z" fill="#ffffff" />
          <path d="M98 196C116 186 140 202 160 192C180 202 204 186 222 196Z" fill="#ffffff" />
          <path d="M76 262C100 250 130 268 160 256C190 268 220 250 244 262Z" fill="#ffffff" />
          {/* lights */}
          <g className="to-tree-lights">
            {bulbs.map(([cx, cy, fill], i) => (
              <circle key={i} cx={cx} cy={cy} r="6" fill={fill} />
            ))}
          </g>
          {/* star */}
          <path d="M160 58 169 80 193 82 175 98 180 121 160 109 140 121 145 98 127 82 151 80Z" fill="#f5c542" />
        </g>

        {/* presents */}
        <g>
          <rect x="800" y="322" width="52" height="42" rx="4" fill="#d94c4c" />
          <rect x="822" y="322" width="8" height="42" fill="#ffffff" />
          <rect x="800" y="338" width="52" height="8" fill="#ffffff" />
          <rect x="858" y="336" width="38" height="30" rx="4" fill="#ccea8d" />
          <rect x="873" y="336" width="8" height="30" fill="#005148" />
          <rect x="612" y="334" width="40" height="32" rx="4" fill="#f5c542" />
          <rect x="628" y="334" width="8" height="32" fill="#d94c4c" />
        </g>

        {/* front snowbank, the same colour as nothing else on the page so the footer reads as buried */}
        <path d="M0 400V356C140 326 250 372 400 350C560 328 660 372 820 354C980 336 1100 376 1260 352C1340 340 1400 350 1440 344V400Z" fill="#ffffff" />
      </svg>
    </div>
  );
}
