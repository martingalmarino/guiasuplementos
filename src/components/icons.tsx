import type { CategorySlug } from "@/data/types";

const common = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function CategoryIcon({ name }: { name: CategorySlug }) {
  return (
    <svg {...common} className="size-7">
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
      <path d="M16 4.8 25.2 10v12L16 27.2 6.8 22V10L16 4.8Z" />
      <path d="M16 11.2v4.2M16 16.6 12.2 19.2M16 16.6l3.8 2.6" />
      <circle cx="16" cy="16.2" r="1.7" fill="currentColor" stroke="none" />
    </>
  );
}

function Proteina() {
  return (
    <>
      <path d="M12.2 9h7.6l.9 3.2v11.4a2.2 2.2 0 0 1-2.2 2.2h-5a2.2 2.2 0 0 1-2.2-2.2V12.2L12.2 9Z" />
      <path d="M13.4 9V6.8A1.3 1.3 0 0 1 14.7 5.5h2.6A1.3 1.3 0 0 1 18.6 6.8V9" />
      <path d="M11.6 15.2h8.8" />
    </>
  );
}

function Ganador() {
  return (
    <>
      <path d="M7 25.5V16.5M13 25.5v-7M19 25.5V13M25 25.5V8.5" />
      <path d="M7 13.5c3.2-.6 5.4-4.2 8.2-4.2 1.8 0 2.8 1.6 5 1.6 2 0 3.2-1.8 4.8-2.8" />
    </>
  );
}

function Aminos() {
  return (
    <>
      <circle cx="8.2" cy="17.5" r="3" />
      <circle cx="16" cy="9.8" r="3" />
      <circle cx="23.8" cy="18.2" r="3" />
      <path d="M10.6 15.6 13.6 11.8M18.3 11.6l3.2 4.4" />
    </>
  );
}

function Pre() {
  return <path d="M17.8 4.8 8.8 17h6.2L13.2 27.2 23.4 14.2h-6.5L17.8 4.8Z" />;
}

function Vitamina() {
  return (
    <>
      <rect x="6.5" y="11" width="19" height="10" rx="5" />
      <path d="M16 11.4v9.2" />
    </>
  );
}
