import type { ReactNode } from "react";
import type { ArtVariant } from "@/data/types";

const ink = "#111111";
const inkSoft = "#2A2A2A";
const white = "#FFFFFF";
const orange = "#F4592F";
const orangeDeep = "#C2410C";

export function EditorialArt({ variant }: { variant: ArtVariant }) {
  return (
    <div className="absolute inset-0" aria-hidden>
      {variant === "creatina" ? <Creatina /> : null}
      {variant === "whey" ? <Whey /> : null}
      {variant === "masa" ? <Masa /> : null}
      {variant === "cadena" ? <Cadena /> : null}
      {variant === "chispa" ? <Chispa /> : null}
      {variant === "vitamina" ? <Vitamina /> : null}
    </div>
  );
}

function Frame({
  children,
  background,
}: {
  children: ReactNode;
  background: string;
}) {
  return (
    <svg
      viewBox="0 0 800 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
    >
      <rect width="800" height="900" fill={background} />
      {children}
    </svg>
  );
}

function Creatina() {
  return (
    <Frame background={ink}>
      <circle cx="640" cy="150" r="210" fill={inkSoft} />
      <circle cx="120" cy="760" r="160" fill={inkSoft} />
      <path d="M190 690 360 250l190 440" fill="none" stroke={white} strokeWidth="18" />
      <path d="M360 250 470 470H250Z" fill={white} opacity="0.14" />
      <circle cx="360" cy="250" r="16" fill={orange} />
      <circle cx="190" cy="690" r="16" fill={white} />
      <circle cx="550" cy="690" r="16" fill={white} />
      <rect x="72" y="72" width="84" height="8" fill={orange} />
    </Frame>
  );
}

function Whey() {
  return (
    <Frame background={ink}>
      <path d="M-20 620c140-80 180-240 320-240s150 120 280 80 180-40 260 20v420H-20Z" fill={orange} />
      <path d="M-20 700c160-60 220-180 360-150s170 40 300-20 140-30 200 10v360H-20Z" fill={orangeDeep} opacity="0.9" />
      <path d="M80 180h120" stroke={white} strokeWidth="10" />
      <circle cx="620" cy="210" r="46" fill="none" stroke={white} strokeWidth="10" />
    </Frame>
  );
}

function Masa() {
  return (
    <Frame background={ink}>
      <rect x="150" y="560" width="500" height="86" rx="18" fill={white} />
      <rect x="190" y="450" width="420" height="86" rx="18" fill={orange} />
      <rect x="230" y="340" width="340" height="86" rx="18" fill={inkSoft} />
      <rect x="280" y="230" width="250" height="86" rx="18" fill={white} />
      <path d="M92 150h70" stroke={orange} strokeWidth="10" />
    </Frame>
  );
}

function Cadena() {
  return (
    <Frame background={inkSoft}>
      <circle cx="180" cy="620" r="78" fill="none" stroke={white} strokeWidth="14" />
      <circle cx="400" cy="390" r="78" fill="none" stroke={white} strokeWidth="14" />
      <circle cx="610" cy="230" r="78" fill={orange} />
      <path d="M240 570 350 450M450 340l90-50" stroke={white} strokeWidth="14" />
      <rect x="72" y="78" width="120" height="8" fill={orange} />
    </Frame>
  );
}

function Chispa() {
  return (
    <Frame background={ink}>
      <path d="M470 80 250 430h150L300 820l280-390H430L470 80Z" fill={white} />
      <circle cx="140" cy="160" r="70" fill={orange} />
      <path d="M96 760h150" stroke={white} strokeWidth="10" />
    </Frame>
  );
}

function Vitamina() {
  return (
    <Frame background={ink}>
      <rect x="250" y="120" width="150" height="460" rx="75" transform="rotate(28 325 350)" fill={orange} />
      <rect x="360" y="250" width="150" height="420" rx="75" transform="rotate(28 435 460)" fill={white} stroke={orangeDeep} strokeWidth="12" />
      <circle cx="150" cy="180" r="36" fill={orange} />
      <path d="M96 760h90" stroke={white} strokeWidth="10" />
    </Frame>
  );
}
