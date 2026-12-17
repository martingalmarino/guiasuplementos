import type { CategorySlug } from "@/data/types";

export function CategoryIcon({ name, className = "h-20 w-20" }: { name: CategorySlug; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={64}
      height={64}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {name === "creatinas" ? <Creatina /> : null}
      {name === "proteinas" ? <Proteina /> : null}
      {name === "ganador-de-peso" ? <Ganador /> : null}
      {name === "aminoacidos" ? <Aminos /> : null}
      {name === "pre-entrenos" ? <Pre /> : null}
      {name === "vitaminas" ? <Vitamina /> : null}
    </svg>
  );
}

function Creatina() {
  return (
    <>
      <path d="M8 24.5h33V48a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V24.5Z" fill="#FFE6DC" />
      <rect x="12.5" y="31" width="24" height="14" rx="2.5" fill="#FFFFFF" />
      <rect x="5.5" y="16.5" width="38" height="8" rx="2.6" fill="#FFFFFF" />
      <path d="M44.5 39.5h12.5v3.2c0 4.2-2.6 7.3-6.25 7.3s-6.25-3.1-6.25-7.3v-3.2Z" fill="#FFFFFF" />
      <g stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 24.5h33V48a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V24.5Z" />
        <rect x="5.5" y="16.5" width="38" height="8" rx="2.6" />
        <rect x="12.5" y="31" width="24" height="14" rx="2.5" />
        <path d="M44.5 39.5h12.5v3.2c0 4.2-2.6 7.3-6.25 7.3s-6.25-3.1-6.25-7.3v-3.2Z" />
        <path d="m57 41.2 5.5-4.6" />
      </g>
      <path d="M18 38h13" stroke="#F4592F" strokeWidth="2.6" strokeLinecap="round" />
    </>
  );
}

function Proteina() {
  return (
    <>
      <path d="M19.5 23h25l-1.5 30a5.5 5.5 0 0 1-5.5 5.2h-11A5.5 5.5 0 0 1 21 53L19.5 23Z" fill="#FFE6DC" />
      <path d="M17.5 16.5h29V23h-29z" fill="#FFFFFF" />
      <g stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19.5 23h25l-1.5 30a5.5 5.5 0 0 1-5.5 5.2h-11A5.5 5.5 0 0 1 21 53L19.5 23Z" />
        <path d="M17.5 16.5h29V23h-29z" />
        <path d="M26.5 16.5v-5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v5" />
        <path d="M20.2 36h5M43.8 36h-5" />
        <path d="M20.7 44h3.5M43.3 44h-3.5" />
      </g>
      <path d="M27 33h10v9H27z" fill="#FFFFFF" stroke="#F4592F" strokeWidth="2.2" strokeLinejoin="round" />
    </>
  );
}

function Ganador() {
  return (
    <>
      <path d="M14 15h36l-1.6 38.2a5 5 0 0 1-5 4.8H20.6a5 5 0 0 1-5-4.8L14 15Z" fill="#FFE6DC" />
      <path d="M13 8.5h38V15H13z" fill="#FFFFFF" />
      <g stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 15h36l-1.6 38.2a5 5 0 0 1-5 4.8H20.6a5 5 0 0 1-5-4.8L14 15Z" />
        <path d="M13 8.5h38V15H13z" />
        <path d="M17.5 11.75h29" strokeDasharray="0.1 4.2" />
        <path d="M20.5 47.5h23" />
      </g>
      <g fill="#111111">
        <rect x="22" y="37" width="5" height="7" rx="1.2" />
        <rect x="29.5" y="32" width="5" height="12" rx="1.2" />
      </g>
      <rect x="37" y="26" width="5" height="18" rx="1.2" fill="#F4592F" />
    </>
  );
}

function Aminos() {
  return (
    <>
      <g stroke="#111111" strokeWidth="2.2" strokeLinecap="round">
        <path d="M32 17 46.72 25.5 46.72 42.5 32 51 17.28 42.5 17.28 25.5Z" strokeLinejoin="round" />
        <path d="M32 17V9.5M32 51v7.5" />
        <circle cx="32" cy="17" r="4.6" fill="#FFE6DC" />
        <circle cx="46.72" cy="25.5" r="4.6" fill="#FFE6DC" />
        <circle cx="46.72" cy="42.5" r="4.6" fill="#FFE6DC" />
        <circle cx="32" cy="51" r="4.6" fill="#FFE6DC" />
        <circle cx="17.28" cy="42.5" r="4.6" fill="#FFE6DC" />
        <circle cx="17.28" cy="25.5" r="4.6" fill="#FFE6DC" />
        <circle cx="32" cy="9.5" r="3" fill="#FFFFFF" />
        <circle cx="32" cy="58.5" r="3" fill="#FFFFFF" />
      </g>
      <circle cx="32" cy="34" r="4.2" fill="#F4592F" />
    </>
  );
}

function Pre() {
  return (
    <>
      <path d="M13 24h22l-1.4 29a5 5 0 0 1-5 4.7H19.4a5 5 0 0 1-5-4.7L13 24Z" fill="#FFE6DC" />
      <path d="M11 17.5h26V24H11z" fill="#FFFFFF" />
      <g stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 24h22l-1.4 29a5 5 0 0 1-5 4.7H19.4a5 5 0 0 1-5-4.7L13 24Z" />
        <path d="M11 17.5h26V24H11z" />
        <path d="M19.5 17.5v-4.5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v4.5" />
        <path d="M17.5 36h6" />
      </g>
      <path
        d="M50.5 6.5 38.5 31.5h8.2l-3.2 24 15.5-27.5h-8.4l4.6-21.5Z"
        fill="#F4592F"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </>
  );
}

function Vitamina() {
  return (
    <g transform="rotate(-40 32 32)">
      <path d="M22 32V21a10 10 0 0 1 20 0v11Z" fill="#F4592F" />
      <path d="M22 32v11a10 10 0 0 0 20 0V32Z" fill="#FFFFFF" />
      <rect x="22" y="11" width="20" height="42" rx="10" stroke="#111111" strokeWidth="2.2" />
      <path d="M22 32h20" stroke="#111111" strokeWidth="2.2" />
      <path d="M27.5 23.5a5 5 0 0 1 3-4.2" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}
