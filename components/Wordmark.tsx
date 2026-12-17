import { site } from "@/lib/site";

export function Wordmark({
  className = "",
  accentClassName = "text-primary",
}: {
  className?: string;
  accentClassName?: string;
}) {
  return (
    <span className={className}>
      {site.wordmark.map((part, index) => (
        <span key={part.text} className={part.accent ? accentClassName : undefined}>
          {index > 0 ? " " : null}
          {part.text}
        </span>
      ))}
    </span>
  );
}
