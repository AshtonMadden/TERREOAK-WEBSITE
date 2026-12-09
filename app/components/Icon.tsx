import type { ReactNode } from "react";

/**
 * The site's icon set: solid, flat, two-tone pictograms drawn on a 48px grid in the brand
 * colours (lime with teal, deep-green details, white for snow). No outlines-in-a-circle.
 * Decorative only: the heading beside each icon carries the meaning.
 */
const L = "#ccea8d"; // lime: main shape
const T = "#019587"; // teal: second shape
const D = "#005148"; // deep green: details cut into the lime
const W = "#ffffff"; // white: snow

const arm = (
  <>
    <path d="M24 24V5" />
    <path d="M18.5 9.5 24 15l5.5-5.5" />
  </>
);

/** Front view of a garage with one, two or three doors, sitting on a strip of snow. */
const garage = (x: number, width: number, doors: number[], doorWidth: number) => (
  <>
    <rect x={x} y="19" width={width} height="24" fill={L} />
    <path d={`M${x - 2.5} 21 24 6l${24 - x + 2.5} 15Z`} fill={T} />
    {doors.map((door) => (
      <g key={door}>
        <rect x={door} y="27" width={doorWidth} height="16" rx="1.5" fill={D} />
        <path d={`M${door + 2} 32h${doorWidth - 4}M${door + 2} 37h${doorWidth - 4}`} stroke={L} strokeWidth="1.4" strokeLinecap="round" />
      </g>
    ))}
    <rect x="1" y="42" width="46" height="4.5" rx="2.25" fill={W} />
  </>
);

const icons = {
  // ---- Services ----
  spade: (
    <>
      <rect x="15" y="3" width="18" height="6" rx="3" fill={T} />
      <rect x="21.5" y="7" width="5" height="21" fill={T} />
      <path d="M12 26h24v6c0 7-5 12-12 14-7-2-12-7-12-14v-6Z" fill={L} />
      <path d="M24 31v9" stroke={D} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  pavers: (
    <>
      <rect x="4" y="7" width="18" height="10" rx="2" fill={L} />
      <rect x="25" y="7" width="19" height="10" rx="2" fill={T} />
      <rect x="4" y="19.5" width="9" height="10" rx="2" fill={T} />
      <rect x="16" y="19.5" width="19" height="10" rx="2" fill={L} />
      <rect x="38" y="19.5" width="6" height="10" rx="2" fill={T} />
      <rect x="4" y="32" width="22" height="10" rx="2" fill={T} />
      <rect x="29" y="32" width="15" height="10" rx="2" fill={L} />
    </>
  ),
  sprout: (
    <>
      <rect x="22.5" y="20" width="3" height="20" fill={T} />
      <path d="M24 29C12 29 6 22 6 11c12 0 18 7 18 18Z" fill={L} />
      <path d="M24 22c0-9 5.5-15 16-15 0 9-5.5 15-16 15Z" fill={L} />
      <path d="M7 45c2-6 8-8 17-8s15 2 17 8H7Z" fill={T} />
    </>
  ),
  snowflake: (
    <>
      <g stroke={L} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 24 24)`}>
            {arm}
          </g>
        ))}
      </g>
      <circle cx="24" cy="24" r="4" fill={T} />
    </>
  ),
  rake: (
    <>
      <path d="M24 3v22" stroke={T} strokeWidth="4.5" strokeLinecap="round" />
      <g stroke={L} strokeWidth="3.6" strokeLinecap="round" fill="none">
        <path d="M24 25 7 43M24 25l-8.5 20M24 25v21M24 25l8.5 20M24 25l17 18" />
      </g>
      <path d="M12 35c7-3.5 17-3.5 24 0" stroke={T} strokeWidth="3.6" strokeLinecap="round" fill="none" />
    </>
  ),
  leaf: (
    <g transform="rotate(22 24 24)">
      <path d="M24 3c10 7 15 15 15 23 0 8-6 14-15 15-9-1-15-7-15-15C9 18 14 10 24 3Z" fill={L} />
      <path d="M24 41v6" stroke={T} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M24 13v27M24 23l-7-5M24 23l7-5M24 31l-8-5.5M24 31l8-5.5" stroke={D} strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </g>
  ),
  sprinkler: (
    <>
      <rect x="12" y="41" width="24" height="4" rx="2" fill={T} />
      <rect x="19" y="29" width="10" height="13" rx="2" fill={T} />
      <rect x="20.5" y="23" width="7" height="7" rx="2" fill={L} />
      <g fill={L}>
        <circle cx="24" cy="16" r="2.4" />
        <circle cx="24" cy="8" r="2.4" />
        <circle cx="16.5" cy="18.5" r="2.4" />
        <circle cx="10.5" cy="12.5" r="2.4" />
        <circle cx="31.5" cy="18.5" r="2.4" />
        <circle cx="37.5" cy="12.5" r="2.4" />
        <circle cx="10" cy="25" r="2.4" />
        <circle cx="38" cy="25" r="2.4" />
      </g>
    </>
  ),
  building: (
    <>
      <rect x="27" y="19" width="16" height="26" rx="2" fill={T} />
      <rect x="5" y="5" width="24" height="40" rx="2" fill={L} />
      <g fill={D}>
        <rect x="10" y="11" width="5" height="5" rx="1" />
        <rect x="19" y="11" width="5" height="5" rx="1" />
        <rect x="10" y="20" width="5" height="5" rx="1" />
        <rect x="19" y="20" width="5" height="5" rx="1" />
        <rect x="10" y="29" width="5" height="5" rx="1" />
        <rect x="19" y="29" width="5" height="5" rx="1" />
        <rect x="14" y="38" width="6" height="7" />
      </g>
      <g fill={L}>
        <rect x="33" y="25" width="5" height="3.5" rx="1" />
        <rect x="33" y="32" width="5" height="3.5" rx="1" />
      </g>
    </>
  ),

  // ---- Guarantees ----
  shield: (
    <>
      <path d="M24 3 7 9.5V22c0 10.5 6.8 19.3 17 23 10.2-3.7 17-12.5 17-23V9.5L24 3Z" fill={L} />
      <path d="m15.5 24 6 6 11-12" stroke={D} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  hardhat: (
    <>
      <path d="M8 31a16 16 0 0 1 32 0H8Z" fill={L} />
      <rect x="20.5" y="9" width="7" height="22" rx="3.5" fill={T} />
      <rect x="3" y="30" width="42" height="7" rx="3.5" fill={T} />
    </>
  ),
  medal: (
    <>
      <path d="M15 27 10.5 45l8.5-4 4 4V29l-8-2Z" fill={T} />
      <path d="m33 27 4.5 18-8.5-4-4 4V29l8-2Z" fill={T} />
      <circle cx="24" cy="18" r="14" fill={L} />
      <path d="m17.5 18.5 4.5 4.5 8.5-9.5" stroke={D} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),

  // ---- Snow pass features ----
  calendar: (
    <>
      <rect x="5" y="8" width="38" height="35" rx="5" fill={T} />
      <path d="M5 19h38v19a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V19Z" fill={L} />
      <rect x="13" y="4" width="4.5" height="10" rx="2.25" fill={L} />
      <rect x="30.5" y="4" width="4.5" height="10" rx="2.25" fill={L} />
      <path d="m16 31 5.5 5.5L32.5 25.5" stroke={D} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  ruler: (
    <>
      <rect x="17" y="3" width="14" height="36" rx="2.5" fill={L} />
      <path d="M17 10h6M17 16h4M17 22h6M17 28h4" stroke={D} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M41 26 33 30.5 41 35V26Z" fill={T} />
      <path d="M3 45c3-8 10-11 21-11s18 3 21 11H3Z" fill={W} />
    </>
  ),
  camera: (
    <>
      <path d="m16 14 3.5-7h9L32 14H16Z" fill={L} />
      <rect x="4" y="13" width="40" height="28" rx="5" fill={L} />
      <circle cx="24" cy="27" r="9" fill={T} />
      <circle cx="24" cy="27" r="4.2" fill={D} />
      <circle cx="37.5" cy="19.5" r="2" fill={D} />
    </>
  ),
  bell: (
    <>
      <circle cx="24" cy="5.5" r="3" fill={T} />
      <path d="M24 7a12.5 12.5 0 0 0-12.5 12.5v8L6 35.5h36l-5.5-8v-8A12.5 12.5 0 0 0 24 7Z" fill={L} />
      <path d="M18.5 38.5a5.5 5.5 0 0 0 11 0h-11Z" fill={T} />
      <path d="M41 9c2.5 3 3.8 6.5 3.8 10M7 9c-2.5 3-3.8 6.5-3.8 10" stroke={T} strokeWidth="3.2" strokeLinecap="round" fill="none" />
    </>
  ),
  picket: (
    <>
      <g transform="rotate(9 24 40)">
        <rect x="20" y="3" width="8" height="38" rx="4" fill={L} />
        <rect x="20" y="10" width="8" height="6" fill={T} />
        <rect x="20" y="21" width="8" height="6" fill={T} />
      </g>
      <path d="M4 45c3-7 10-10 20-10s17 3 20 10H4Z" fill={W} />
    </>
  ),
  card: (
    <>
      <rect x="3" y="9" width="42" height="30" rx="5" fill={L} />
      <rect x="3" y="15.5" width="42" height="6.5" fill={D} />
      <rect x="8.5" y="27.5" width="10" height="6" rx="1.5" fill={T} />
      <rect x="23" y="29" width="15" height="3" rx="1.5" fill={D} />
    </>
  ),

  // ---- Who we serve ----
  condo: (
    <>
      <rect x="6" y="4" width="20" height="41" rx="2" fill={L} />
      <g fill={D}>
        <rect x="10" y="9" width="4.5" height="4.5" rx="1" />
        <rect x="17.5" y="9" width="4.5" height="4.5" rx="1" />
        <rect x="10" y="17.5" width="4.5" height="4.5" rx="1" />
        <rect x="17.5" y="17.5" width="4.5" height="4.5" rx="1" />
        <rect x="10" y="26" width="4.5" height="4.5" rx="1" />
        <rect x="17.5" y="26" width="4.5" height="4.5" rx="1" />
      </g>
      <path d="M24 28.5 34 20l10 8.5V45H24V28.5Z" fill={T} />
      <rect x="31.5" y="35" width="5" height="10" fill={L} />
    </>
  ),
  factory: (
    <>
      <rect x="35.5" y="6" width="7" height="12" rx="1.5" fill={T} />
      <path d="M4 45V24.5l11 6.5v-6.5l11 6.5v-6.5l11 6.5V17h6.5v28H4Z" fill={L} />
      <g fill={D}>
        <rect x="9" y="35.5" width="6" height="5.5" rx="1" />
        <rect x="19.5" y="35.5" width="6" height="5.5" rx="1" />
        <rect x="30" y="35.5" width="6" height="5.5" rx="1" />
      </g>
    </>
  ),
  house: (
    <>
      <path d="M8 23 24 9.5 40 23v20a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V23Z" fill={L} />
      <path d="M4 24.5 24 7l20 17.5" stroke={T} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="20" y="31" width="8" height="14" rx="1" fill={D} />
    </>
  ),

  // ---- Why choose us ----
  // Pavers on a bedding layer on a compacted base
  layers: (
    <>
      <rect x="4" y="6" width="12" height="9" rx="2" fill={L} />
      <rect x="18" y="6" width="12" height="9" rx="2" fill={L} />
      <rect x="32" y="6" width="12" height="9" rx="2" fill={L} />
      <rect x="4" y="18" width="40" height="7" rx="2" fill={T} />
      <rect x="4" y="28" width="40" height="15" rx="3" fill={D} />
      <g fill={L}>
        <circle cx="11" cy="33" r="1.8" />
        <circle cx="20" cy="38" r="1.8" />
        <circle cx="28" cy="32.5" r="1.8" />
        <circle cx="37" cy="37.5" r="1.8" />
        <circle cx="13.5" cy="39" r="1.3" />
        <circle cx="33" cy="33" r="1.3" />
      </g>
    </>
  ),
  // A written quote with the price confirmed
  quote: (
    <>
      <path d="M9 7a4 4 0 0 1 4-4h15l11 11v27a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4V7Z" fill={L} />
      <path d="M28 3v8a3 3 0 0 0 3 3h8L28 3Z" fill={T} />
      <path d="M15 19h10M15 26h18M15 33h8" stroke={D} strokeWidth="3" strokeLinecap="round" />
      <circle cx="33.5" cy="36.5" r="8.5" fill={T} />
      <path d="m29.5 36.5 3 3 5.2-6" stroke={L} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  // A tape measure with the tape pulled out
  tape: (
    <>
      <rect x="3" y="27" width="42" height="10" rx="2" fill={T} />
      <path d="M32 27v5M37 27v3.5M42 27v5" stroke={L} strokeWidth="2.2" strokeLinecap="round" />
      <rect x="3" y="6" width="26" height="31" rx="7" fill={L} />
      <circle cx="16" cy="20" r="8" fill={T} />
      <circle cx="16" cy="20" r="3" fill={D} />
      <rect x="42" y="24" width="4" height="17" rx="2" fill={L} />
    </>
  ),
  // A crew member in a hard hat
  crew: (
    <>
      <path d="M8 46c0-9 7-15 16-15s16 6 16 15H8Z" fill={T} />
      <circle cx="24" cy="21" r="9" fill={L} />
      <path d="M13 17a11 11 0 0 1 22 0H13Z" fill={T} />
      <rect x="10" y="16" width="28" height="4" rx="2" fill={T} />
      <rect x="22" y="5" width="4" height="9" rx="2" fill={L} />
    </>
  ),
  // ---- Snow calculator ----
  garage1: garage(13, 22, [17.5], 13),
  garage2: garage(6, 36, [9.5, 25], 13.5),
  garage3: garage(2.5, 43, [5.5, 18.75, 32], 10.5),
  // Top view: house, driveway and front walk running down to the city sidewalk
  drivewayWalk: (
    <>
      <rect x="5" y="3" width="38" height="15" rx="3" fill={T} />
      <rect x="23" y="18" width="18" height="19" fill={L} />
      <rect x="9" y="18" width="6" height="19" fill={L} />
      <rect x="1" y="36" width="46" height="8" rx="2" fill={W} />
      <path d="M12.5 36v8M24 36v8M35.5 36v8" stroke={D} strokeWidth="1.4" />
    </>
  ),
  // Top view: house and front walk only, no driveway
  walkOnly: (
    <>
      <rect x="5" y="3" width="38" height="15" rx="3" fill={T} />
      <rect x="20.5" y="18" width="7" height="19" fill={L} />
      <rect x="1" y="36" width="46" height="8" rx="2" fill={W} />
      <path d="M12.5 36v8M24 36v8M35.5 36v8" stroke={D} strokeWidth="1.4" />
    </>
  ),
  // A corner lot with sidewalk wrapping two sides
  cornerWalk: (
    <>
      <rect x="3" y="3" width="29" height="29" rx="4" fill={T} />
      <path d="M37 3h8v42H3v-8h34V3Z" fill={L} />
      <path d="M37 14h8M37 25h8M14 37v8M25 37v8M37 37l8 8" stroke={D} strokeWidth="1.4" />
    </>
  ),
  // Stepping stones leading to a back door
  backPath: (
    <>
      <rect x="11" y="2" width="26" height="13" rx="3" fill={T} />
      <circle cx="31" cy="8.5" r="1.8" fill={L} />
      <rect x="13" y="19" width="18" height="8" rx="3" fill={L} />
      <rect x="19" y="29.5" width="19" height="8" rx="3" fill={L} />
      <rect x="10" y="40" width="19" height="7" rx="3" fill={L} />
    </>
  ),
  stairs: (
    <>
      <path d="M3 45V34h13V23h13V12h16v33H3Z" fill={L} />
      <rect x="2" y="31" width="15.5" height="4" rx="2" fill={T} />
      <rect x="15" y="20" width="15.5" height="4" rx="2" fill={T} />
      <rect x="28" y="9" width="18" height="4" rx="2" fill={T} />
    </>
  ),
  deck: (
    <>
      <rect x="3" y="5" width="42" height="3.5" rx="1.75" fill={T} />
      <path d="M7.5 8v12M15.75 8v12M24 8v12M32.25 8v12M40.5 8v12" stroke={T} strokeWidth="2.6" />
      <rect x="2" y="20" width="44" height="10" rx="2" fill={L} />
      <path d="M13 20v10M24 20v10M35 20v10" stroke={D} strokeWidth="1.4" />
      <rect x="7" y="30" width="5" height="15" fill={T} />
      <rect x="36" y="30" width="5" height="15" fill={T} />
    </>
  ),
  // A car parked on a pad, seen from above
  parkingPad: (
    <>
      <rect x="5" y="3" width="38" height="42" rx="4" fill={L} />
      <rect x="14" y="9" width="20" height="30" rx="7" fill={T} />
      <rect x="17" y="16" width="14" height="6" rx="2" fill={D} />
      <rect x="17" y="30" width="14" height="4" rx="2" fill={D} />
    </>
  ),
  // The ridge of snow a plow leaves across the end of a driveway
  windrow: (
    <>
      <path d="M13 2h22l4 30H9l4-30Z" fill={L} />
      <path d="M2 41c2-10 6-15 11-15 3 0 4 2 6 2s3-6 7-6 4 5 7 5 3-2 5-2c4 0 7 6 8 16H2Z" fill={W} />
      <rect x="1" y="39.5" width="46" height="6" rx="3" fill={T} />
    </>
  ),
  // A bag of ice melt
  iceMelt: (
    <>
      <path d="M12 13h24l4 29a3 3 0 0 1-3 3.4H11A3 3 0 0 1 8 42l4-29Z" fill={L} />
      <rect x="13" y="4" width="22" height="8" rx="3" fill={T} />
      <g stroke={D} strokeWidth="2.4" strokeLinecap="round">
        <path d="M24 21v16M17 25l14 8M31 25l-14 8" />
      </g>
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof icons;

export default function Icon({ name, className = "h-12 w-12 md:h-14 md:w-14" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false">
      {icons[name]}
    </svg>
  );
}
