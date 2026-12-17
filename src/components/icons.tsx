import type { CategorySlug } from "@/data/types";

const palette = {
  forest: "#1b4f3a",
  deep: "#123528",
  mid: "#246349",
  cream: "#f6f1e6",
  sand: "#e7dcc8",
  moss: "#d5eadc",
  clay: "#c4623a",
  paper: "#fbf8f2",
};

export function CategoryIcon({ name, className = "h-20 w-20" }: { name: CategorySlug; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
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
      <g transform="translate(70 2) rotate(16 24 24)">
        <rect x="28" y="2" width="8" height="28" rx="4" fill={palette.sand} />
        <rect x="30.2" y="6" width="3.6" height="20" rx="1.8" fill={palette.forest} />
        <ellipse cx="22" cy="32" rx="18" ry="9" fill={palette.deep} />
        <ellipse cx="22" cy="29.5" rx="18" ry="9" fill={palette.cream} />
        <ellipse cx="22" cy="29.5" rx="11" ry="5" fill={palette.sand} />
        <path d="M16 27.5 19 20l3 7.5-3 3Z" fill={palette.paper} />
        <path d="M24 24.5 28 15l4 9.5-4 4Z" fill={palette.moss} />
        <path d="M31 28.5 33.5 22l2.5 6.5-2.5 2.5Z" fill={palette.clay} />
      </g>
      <path d="M16 62c0-7 10-12 26-12h28c16 0 26 5 26 12v34c0 9-12 16-26 16H42c-14 0-26-7-26-16V62Z" fill={palette.forest} />
      <path d="M22 66c1 22 4 34 8 40 8 3 18 4 28 2 2-14 1-30-1-42-10 3-24 3-35 0Z" fill={palette.mid} />
      <ellipse cx="56" cy="62" rx="40" ry="13" fill={palette.deep} />
      <ellipse cx="56" cy="57" rx="40" ry="13" fill={palette.cream} />
      <ellipse cx="56" cy="57" rx="26" ry="7.5" fill={palette.sand} />
      <path d="M44 53.5 48 44l4 9.5-4 4Z" fill={palette.paper} />
      <path d="M56 50 61 39l4.5 11-4.5 5Z" fill={palette.forest} />
      <path d="M67 54.5 70 47l3 7.5-3 3.5Z" fill={palette.clay} />
      <rect x="34" y="76" width="44" height="18" rx="5" fill={palette.cream} />
      <rect x="40" y="81" width="16" height="3" rx="1.5" fill={palette.forest} />
      <rect x="40" y="87" width="28" height="2.4" rx="1.2" fill={palette.clay} />
    </>
  );
}

function Proteina() {
  return (
    <>
      <ellipse cx="60" cy="110" rx="24" ry="5" fill={palette.sand} />
      <path d="M38 32h44c3 0 5 2.2 5 5l-5 64c-1 7-7 11-16 11H46c-9 0-15-4-16-11L33 37c0-2.8 2-5 5-5Z" fill={palette.forest} />
      <path d="M40 38c-1 10-2 42-1 60 10 3 20 3 30 0 1-18.5.4-46-2-60-8 2-18 2-27 0Z" fill={palette.mid} />
      <rect x="36" y="20" width="48" height="14" rx="4" fill={palette.deep} />
      <rect x="50" y="11" width="20" height="11" rx="3.5" fill={palette.cream} />
      <rect x="56" y="8" width="8" height="6" rx="2" fill={palette.clay} />
      <rect x="48" y="46" width="28" height="42" rx="7" fill={palette.deep} />
      <path d="M48 68c7 5 14-4 20-1 5 2 8 2 8 2v16c0 4-3 7-8 7H56c-5 0-8-3-8-7V68Z" fill={palette.moss} />
      <path d="M50 72c6 3 11-3 18 0v5c-7 2-12-3-18 0v-5Z" fill={palette.paper} opacity="0.85" />
      <rect x="40" y="50" width="7" height="2.4" rx="1.2" fill={palette.cream} />
      <rect x="40" y="58" width="7" height="2.4" rx="1.2" fill={palette.cream} />
      <rect x="40" y="66" width="7" height="2.4" rx="1.2" fill={palette.sand} />
    </>
  );
}

function Ganador() {
  return (
    <>
      <path d="M24 44 32 30h56l8 14 7 54c0 9-9 16-20 16H37c-11 0-20-7-20-16l7-54Z" fill={palette.forest} />
      <path d="M30 48c2 28 4 46 10 56 10 4 24 5 36 1 3-18 2-40-1-57-14 4-30 4-45 0Z" fill={palette.mid} />
      <rect x="30" y="26" width="60" height="12" rx="3" fill={palette.cream} />
      <rect x="36" y="31" width="48" height="2.2" rx="1" fill={palette.forest} opacity="0.35" />
      <rect x="36" y="56" width="48" height="40" rx="8" fill={palette.deep} />
      <rect x="44" y="76" width="9" height="14" rx="2.5" fill={palette.moss} />
      <rect x="56" y="66" width="9" height="24" rx="2.5" fill={palette.cream} />
      <rect x="68" y="56" width="9" height="34" rx="2.5" fill={palette.clay} />
      <ellipse cx="92" cy="50" rx="16" ry="8" fill={palette.deep} />
      <ellipse cx="92" cy="47" rx="16" ry="8" fill={palette.cream} />
      <ellipse cx="92" cy="47" rx="10" ry="4.5" fill={palette.sand} />
      <path d="M88 45.5 90.5 39l2.5 6.5-2.5 2.5Z" fill={palette.paper} />
      <path d="M95 44.5 98 37l3 7.5-3 3Z" fill={palette.clay} />
    </>
  );
}

function Aminos() {
  return (
    <>
      <path d="M42 70 56 48" stroke={palette.clay} strokeWidth="7" strokeLinecap="round" />
      <path d="M80 46 94 64" stroke={palette.clay} strokeWidth="7" strokeLinecap="round" />
      <circle cx="30" cy="80" r="16" fill={palette.forest} />
      <circle cx="30" cy="80" r="7" fill={palette.cream} />
      <circle cx="68" cy="38" r="18" fill={palette.forest} />
      <circle cx="68" cy="38" r="8" fill={palette.cream} />
      <circle cx="68" cy="38" r="3.4" fill={palette.clay} />
      <circle cx="102" cy="72" r="14" fill={palette.deep} />
      <circle cx="102" cy="72" r="6" fill={palette.moss} />
      <g transform="translate(14 98)">
        <rect width="34" height="13" rx="6.5" fill={palette.forest} />
        <path d="M17 0h10.5a6.5 6.5 0 0 1 0 13H17V0Z" fill={palette.cream} />
        <ellipse cx="10" cy="4.2" rx="5" ry="2" fill={palette.moss} opacity="0.9" />
      </g>
      <g transform="translate(52 102)">
        <rect width="30" height="12" rx="6" fill={palette.cream} />
        <path d="M0 0h12a6 6 0 0 0 0 12H0V0Z" fill={palette.clay} />
      </g>
    </>
  );
}

function Pre() {
  return (
    <>
      <ellipse cx="42" cy="110" rx="18" ry="4.5" fill={palette.sand} />
      <path d="M24 38h34c2.4 0 4 2 4 4.4L57 96c-.8 6-5.4 10-12 10H35c-6.4 0-11-4-12-10L20 42.4c0-2.4 1.8-4.4 4-4.4Z" fill={palette.forest} />
      <path d="M26 44c-.6 12-.4 36.5.6 50 7 2.4 15 2.4 22 0 .6-14 .2-36-1.2-50-7 1.6-15 1.6-21.4 0Z" fill={palette.mid} />
      <rect x="22" y="27" width="38" height="13" rx="3.5" fill={palette.deep} />
      <rect x="32" y="17" width="18" height="12" rx="3.5" fill={palette.cream} />
      <rect x="38" y="14" width="6" height="5" rx="2" fill={palette.clay} />
      <rect x="32" y="52" width="18" height="30" rx="5" fill={palette.deep} />
      <path d="M32 66c5 3.5 9-2.5 14-.4 3 1.4 4 1.6 4 1.6v12.2c0 2.6-2 4.6-5 4.6h-8c-3 0-5-2-5-4.6V66Z" fill={palette.moss} />
      <path d="M70 12 46 56h18L56 92l34-46H74l10-34H70Z" fill={palette.clay} />
      <path d="M72 26 58 52h12l-5 16 18-24H73l8-18H72Z" fill={palette.cream} />
    </>
  );
}

function Vitamina() {
  return (
    <>
      <g transform="translate(8 34) rotate(-28 42 16)">
        <rect width="86" height="32" rx="16" fill={palette.forest} />
        <path d="M43 0h27a16 16 0 0 1 0 32H43V0Z" fill={palette.cream} />
        <ellipse cx="24" cy="11" rx="12" ry="5" fill={palette.moss} />
        <ellipse cx="62" cy="10" rx="10" ry="3.5" fill={palette.paper} opacity="0.8" />
      </g>
      <g transform="translate(22 58) rotate(16 40 15)">
        <rect width="82" height="30" rx="15" fill={palette.cream} />
        <path d="M0 0h30a15 15 0 0 0 0 30H0V0Z" fill={palette.clay} />
        <ellipse cx="16" cy="10" rx="8" ry="3.2" fill={palette.paper} opacity="0.45" />
        <ellipse cx="56" cy="10" rx="12" ry="4" fill={palette.sand} />
      </g>
    </>
  );
}
