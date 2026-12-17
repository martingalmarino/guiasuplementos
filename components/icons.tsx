import type { SVGProps } from "react";
import type { CategoryIconName } from "@/lib/schemas";

type IconProps = SVGProps<SVGSVGElement>;

function Glyph(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

function CreatinaIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8" />
      <rect x="7" y="8" width="10" height="12" rx="1.5" />
      <path d="M7 12.5h10" />
    </Glyph>
  );
}

function ProteinaIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M5 14.5a5 5 0 0 0 10 0V8H5v6.5Z" />
      <path d="M15 10.5h3.2a2 2 0 0 1 0 4H15" />
    </Glyph>
  );
}

function PesoIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M12 3.5v3" />
      <path d="M12 6.5 6.5 14" />
      <path d="M12 6.5 17.5 13.5" />
      <path d="M6.5 14h4.2" />
      <path d="M13.2 13.5H17.5" />
      <path d="M12 6.5V20" />
      <path d="M8 20h8" />
    </Glyph>
  );
}

function AminoIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <circle cx="6" cy="14" r="2.25" />
      <circle cx="12" cy="7" r="2.25" />
      <circle cx="18" cy="15" r="2.25" />
      <path d="M8 12.6 10.2 8.8" />
      <path d="M13.8 8.6 16.2 13.2" />
    </Glyph>
  );
}

function PreIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M13 2.5 6 13h5l-1 8.5L18 10h-5l0-7.5Z" />
    </Glyph>
  );
}

function VitaminaIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <rect x="2.5" y="8" width="19" height="8" rx="4" />
      <path d="M12 8v8" />
    </Glyph>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </Glyph>
  );
}

const icons = {
  creatina: CreatinaIcon,
  proteina: ProteinaIcon,
  peso: PesoIcon,
  amino: AminoIcon,
  pre: PreIcon,
  vitamina: VitaminaIcon,
} as const;

export function CategoryIcon({
  name,
  className = "h-6 w-6",
}: {
  name: CategoryIconName;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} />;
}
