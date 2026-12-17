import { site, siteWordmark } from "@/config/site";

/**
 * Lockup de la Propuesta B (cápsula diagonal).
 * Proporciones del SVG aprobado (461.92×77.76): la cápsula es el isotipo
 * 64×64 escalado 1.12, y el wordmark es Roboto a 45.6px sin tracking.
 * La primera palabra va en 700 y el resto en 500. El texto sale de `site.name`.
 */
const CAPSULE_ORANGE =
  "M22.69 22.10 L30.34 12.98 A13.5 13.5 0 0 1 51.02 30.34 L43.37 39.45 Z";
const CAPSULE_HALF =
  "M20.63 24.55 L12.98 33.66 A13.5 13.5 0 0 0 33.66 51.02 L41.31 41.90 Z";

type LogoTone = "light" | "inverted";

export function LogoLockup({
  tone = "light",
  className = "",
}: {
  tone?: LogoTone;
  className?: string;
}) {
  const { lead, rest } = siteWordmark(site.name);
  const leadClass = tone === "light" ? "font-bold text-ink" : "font-bold text-on-footer";
  const restClass = tone === "light" ? "font-medium text-copy" : "font-medium text-footer-muted";
  const halfClass = tone === "light" ? "fill-ink" : "fill-on-footer";

  return (
    <span className={`logo-lockup ${className}`}>
      <svg viewBox="0 0 64 64" aria-hidden>
        <path d={CAPSULE_ORANGE} className="fill-accent" />
        <path d={CAPSULE_HALF} className={halfClass} />
      </svg>
      <span>
        <span className={leadClass}>{lead}</span>
        {rest ? <span className={restClass}>{` ${rest}`}</span> : null}
      </span>
    </span>
  );
}
