import type { ReactNode } from "react";
import type { ArtVariant } from "@/data/types";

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
    <Frame background="#1b4f3a">
      <circle cx="640" cy="150" r="210" fill="#143c2c" />
      <circle cx="120" cy="760" r="160" fill="#143c2c" />
      <path d="M190 690 360 250l190 440" fill="none" stroke="#f6f1e8" strokeWidth="18" />
      <path d="M360 250 470 470H250Z" fill="#f6f1e8" opacity="0.14" />
      <circle cx="360" cy="250" r="16" fill="#e7c7b6" />
      <circle cx="190" cy="690" r="16" fill="#f6f1e8" />
      <circle cx="550" cy="690" r="16" fill="#f6f1e8" />
      <rect x="72" y="72" width="84" height="8" fill="#e7c7b6" />
    </Frame>
  );
}

function Whey() {
  return (
    <Frame background="#f7f1e6">
      <path d="M-20 620c140-80 180-240 320-240s150 120 280 80 180-40 260 20v420H-20Z" fill="#1b4f3a" />
      <path d="M-20 700c160-60 220-180 360-150s170 40 300-20 140-30 200 10v360H-20Z" fill="#9a4324" opacity="0.9" />
      <path d="M80 180h120" stroke="#1b4f3a" strokeWidth="10" />
      <circle cx="620" cy="210" r="46" fill="none" stroke="#1b4f3a" strokeWidth="10" />
    </Frame>
  );
}

function Masa() {
  return (
    <Frame background="#161815">
      <rect x="150" y="560" width="500" height="86" rx="18" fill="#f3f0e8" />
      <rect x="190" y="450" width="420" height="86" rx="18" fill="#e7c7b6" />
      <rect x="230" y="340" width="340" height="86" rx="18" fill="#1b4f3a" />
      <rect x="280" y="230" width="250" height="86" rx="18" fill="#f3f0e8" />
      <path d="M92 150h70" stroke="#e7c7b6" strokeWidth="10" />
    </Frame>
  );
}

function Cadena() {
  return (
    <Frame background="#3f5346">
      <circle cx="180" cy="620" r="78" fill="none" stroke="#f3f0e8" strokeWidth="14" />
      <circle cx="400" cy="390" r="78" fill="none" stroke="#f3f0e8" strokeWidth="14" />
      <circle cx="610" cy="230" r="78" fill="#e7c7b6" />
      <path d="M240 570 350 450M450 340l90-50" stroke="#f3f0e8" strokeWidth="14" />
      <rect x="72" y="78" width="120" height="8" fill="#e7c7b6" />
    </Frame>
  );
}

function Chispa() {
  return (
    <Frame background="#9a4324">
      <path d="M470 80 250 430h150L300 820l280-390H430L470 80Z" fill="#f6f1e8" />
      <circle cx="140" cy="160" r="70" fill="#7d341c" />
      <path d="M96 760h150" stroke="#f6f1e8" strokeWidth="10" />
    </Frame>
  );
}

function Vitamina() {
  return (
    <Frame background="#e7f0ea">
      <rect x="250" y="120" width="150" height="460" rx="75" transform="rotate(28 325 350)" fill="#1b4f3a" />
      <rect x="360" y="250" width="150" height="420" rx="75" transform="rotate(28 435 460)" fill="#f7f1e6" stroke="#1b4f3a" strokeWidth="12" />
      <circle cx="150" cy="180" r="36" fill="#9a4324" />
      <path d="M96 760h90" stroke="#1b4f3a" strokeWidth="10" />
    </Frame>
  );
}
