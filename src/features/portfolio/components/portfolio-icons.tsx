import type { services } from "@/features/portfolio/data/portfolio";

type ServiceName = (typeof services)[number]["icon"];

const serviceArtwork = {
  website: (
    <>
      <path d="M32 22H4V7h30v6M17 22v4m-6 1h15M4 18h22" />
      <path d="m14 10-3.5 3 3.5 3m7-6 3.5 3-3.5 3m-2-6.5-2 7" />
      <Gear />
    </>
  ),
  app: (
    <>
      <path d="M25 13V6a2 2 0 0 0-2-2H11a2 2 0 0 0-2 2v25a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M9 8h16M9 28h16m-10 2.5h4" />
      <path d="m15 11-3 2.5 3 2.5m5-5 3 2.5m-4-3-2 6" />
      <Gear transform="translate(-6 2)" />
    </>
  ),
  hosting: (
    <>
      <path d="M12 24h-1a6 6 0 0 1-1-11.9 8.5 8.5 0 0 1 16.5-1.6A6.8 6.8 0 0 1 29 24" />
      <rect x="12" y="16" width="16" height="15" rx="1.5" />
      <path d="M12 21h16m-16 5h16m-12-7.5h1m-1 5h1m-1 5h1m4-10h3m-3 5h3m-3 5h3" />
    </>
  ),
};

function Gear({ transform }: { transform?: string }) {
  return (
    <g transform={transform}>
      <path d="M31 14h3l.5 2 1.6.9 2-.6 1.5 2.6-1.5 1.4v1.8l1.5 1.4-1.5 2.6-2-.6-1.6.9-.5 2h-3l-.5-2-1.6-.9-2 .6-1.5-2.6 1.5-1.4v-1.8l-1.5-1.4 1.5-2.6 2 .6 1.6-.9z" />
      <circle cx="32.5" cy="21.2" r="2.5" />
    </g>
  );
}

export function ServiceIcon({ name }: { name: ServiceName }) {
  return (
    <svg
      className="service-icon"
      viewBox="0 0 44 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {serviceArtwork[name]}
    </svg>
  );
}

export function ArrowUpRight() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
