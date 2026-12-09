const p = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  "aria-hidden": true,
};
export const Bag = () => (
  <svg {...p}>
    <path d="M5 8h14l-1 12H6L5 8z" />
    <path d="M9 8a3 3 0 016 0" />
  </svg>
);
export const Grid = () => (
  <svg {...p}>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
  </svg>
);
export const User = () => (
  <svg {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
  </svg>
);
export const Moon = () => (
  <svg {...p}>
    <path d="M20 14A8 8 0 1110 4a7 7 0 0010 10z" />
  </svg>
);
export const X = () => (
  <svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const Star = () => (
  <svg {...p}>
    <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7L12 3z" />
  </svg>
);
