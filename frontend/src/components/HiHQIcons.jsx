// Custom SVG icons drawn in HiHQ line-art style
// Matches the mascot: single-weight 1.75 stroke, navy #1C2229, green accent #AECB6D
import React from "react";

const base = {
  width: 56,
  height: 56,
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: "#1C2229",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const Accent = "#AECB6D";

export const PestControlIcon = (p) => (
  <svg {...base} {...p}>
    <ellipse cx="32" cy="36" rx="11" ry="14" />
    <path d="M32 22V14" />
    <path d="M28 14l4-4 4 4" />
    <path d="M21 28l-7-3" />
    <path d="M43 28l7-3" />
    <path d="M21 36H12" />
    <path d="M43 36h9" />
    <path d="M22 46l-8 4" />
    <path d="M42 46l8 4" />
    <circle cx="28" cy="32" r="1.2" fill={Accent} stroke="none" />
    <circle cx="36" cy="32" r="1.2" fill={Accent} stroke="none" />
    <path d="M32 40v6" stroke={Accent} />
  </svg>
);

export const TreeFellingIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M32 10c6 3 9 8 9 13 0 3-2 5-4 5h-3v6h5c2 0 4 2 4 5 0 4-4 7-11 7s-11-3-11-7c0-3 2-5 4-5h5v-6h-3c-2 0-4-2-4-5 0-5 3-10 9-13z" />
    <path d="M32 46v10" />
    <path d="M27 56h10" />
    <path d="M30 24c1-2 3-3 4-3" stroke={Accent} />
  </svg>
);

export const PalmTrimmingIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M32 26c-6-8-14-8-18-4 4-1 9 0 13 3" />
    <path d="M32 26c6-8 14-8 18-4-4-1-9 0-13 3" />
    <path d="M32 26c-2-9-9-13-15-12 4 2 8 6 10 11" />
    <path d="M32 26c2-9 9-13 15-12-4 2-8 6-10 11" />
    <path d="M32 26v28" />
    <path d="M30 32l4 4" />
    <path d="M30 40l4 4" />
    <path d="M30 48l4 4" />
    <circle cx="32" cy="24" r="2" fill={Accent} stroke="none" />
  </svg>
);

export const ExtensionsIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M10 32l14-12 14 12" />
    <path d="M14 30v22h20V30" />
    <path d="M38 38h14v14H38z" stroke={Accent} />
    <path d="M22 52v-10h6v10" />
    <path d="M45 45v0" stroke={Accent} />
  </svg>
);

export const NewBuildsIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 28l20-14 20 14" />
    <path d="M16 26v26h32V26" />
    <path d="M28 52V36h8v16" />
    <path d="M16 18l4-2" />
    <path d="M44 18l-4-2" />
    <path d="M32 14v-4" stroke={Accent} />
    <circle cx="32" cy="8" r="1.5" fill={Accent} stroke="none" />
  </svg>
);

export const WaterIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M32 8c8 10 14 18 14 26 0 8-6 14-14 14s-14-6-14-14c0-8 6-16 14-26z" />
    <path d="M24 34c0 4 3 8 8 8" stroke={Accent} />
  </svg>
);

export const MaintenanceIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M40 14l8 8-4 4-8-8z" />
    <path d="M36 18L18 36l-4 10 10-4 18-18" />
    <circle cx="22" cy="42" r="2" fill={Accent} stroke="none" />
  </svg>
);

export const PlumbingIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M14 20h12v8H14z" />
    <path d="M20 28v20" />
    <path d="M14 48h12" />
    <path d="M30 36h12" />
    <path d="M42 30v12h8V30z" />
    <path d="M46 30v-8" />
    <circle cx="46" cy="18" r="3" fill={Accent} stroke="none" />
  </svg>
);

export const ElectricianIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M34 8L18 36h12l-4 20 18-28H32l4-20z" fill={Accent} stroke="#1C2229" />
  </svg>
);

export const PaintingIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="12" y="14" width="28" height="10" rx="2" />
    <path d="M22 24v6h8v-6" />
    <path d="M26 30v8" />
    <rect x="22" y="38" width="8" height="16" rx="2" stroke={Accent} />
    <path d="M40 14h10v6H40z" />
  </svg>
);

export const GardenIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M32 50c0-10 6-18 14-20-2 10-8 18-14 20z" />
    <path d="M32 50c0-10-6-18-14-20 2 10 8 18 14 20z" />
    <path d="M32 50V28" />
    <path d="M28 56h8" />
    <circle cx="32" cy="24" r="3" fill={Accent} stroke="none" />
  </svg>
);

// "Why HiHQ" value icons
export const VerifiedIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M32 8l18 6v14c0 12-8 22-18 26-10-4-18-14-18-26V14z" />
    <path d="M22 30l8 8 14-14" stroke={Accent} strokeWidth="2.25" />
  </svg>
);

export const DirectIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 16h32a4 4 0 014 4v18a4 4 0 01-4 4H26l-10 8v-8h-4a4 4 0 01-4-4V20a4 4 0 014-4z" />
    <circle cx="22" cy="30" r="1.5" fill={Accent} stroke="none" />
    <circle cx="30" cy="30" r="1.5" fill={Accent} stroke="none" />
    <circle cx="38" cy="30" r="1.5" fill={Accent} stroke="none" />
  </svg>
);

export const LocalIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M32 8c10 0 18 7 18 17 0 13-18 31-18 31S14 38 14 25c0-10 8-17 18-17z" />
    <circle cx="32" cy="24" r="6" stroke={Accent} strokeWidth="2.25" />
  </svg>
);

export const FreeIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M16 24h32" />
    <path d="M16 40h32" />
    <path d="M32 12v40" />
    <path d="M40 16c-4 0-8 2-8 6s4 6 8 6 8 2 8 6-4 6-8 6" stroke={Accent} strokeWidth="2.25" />
  </svg>
);

// HiHQ house mark (for hero watermark + small inline use)
export const HouseMark = (p) => (
  <svg viewBox="0 0 200 220" fill="none" stroke="#1C2229" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M30 100 L100 30 L170 100 L170 200 L30 200 Z" />
    <path d="M100 110c4-2 8-2 12 0v6" stroke={Accent} strokeWidth="2" />
    <path d="M96 116l8-8 8 8" fill={Accent} stroke={Accent} />
  </svg>
);
