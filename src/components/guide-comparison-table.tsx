import Image from "next/image";

/** Tipo de vendedor solo cuando la guía lo declara. Sin dato, no hay chip. */
export type SellerKind = "oficial" | "revendedor" | "opcion-oficial" | "oficial-revendedor";

export type ComparisonLogo = {
  src: string;
  width: number;
  height: number;
  /** Fondo tinta para logos que ya vienen sobre negro. No recorta el archivo. */
  framed?: "light" | "dark";
};

export type ComparisonColumn = {
  key: string;
  /** Título corto del encabezado. Puede llevar un salto con \n. */
  label: string;
  /** Segunda línea, por ejemplo la unidad. */
  unit?: string;
  /** Nota bajo el título, por ejemplo «Métrica principal». */
  note?: string;
};

export type ComparisonRow = {
  id: string;
  rank: number;
  brand: string;
  product: string;
  presentation: string;
  logo?: ComparisonLogo;
  /** Valores ya formateados, uno por `columns.key`. */
  values: Record<string, string>;
  /**
   * Monto numérico de `highlightMetricKey`.
   * La barra es este monto dividido por el máximo de la columna.
   */
  highlightAmount: number;
  seller: string;
  sellerKind?: SellerKind;
  sellerKindLabel?: string;
  fichaHref: string;
  mercadoLibreHref: string;
  /** Fila del extremo factual (el menor costo, el mayor rendimiento declarado, etc.). */
  best?: boolean;
};

export type ComparisonLegendItem =
  | { kind: "bar"; label: string }
  | { kind: SellerKind; label: string };

export type GuideComparisonTableProps = {
  kicker: string;
  caption: string;
  /** Línea corta a la derecha del título, por ejemplo «10 productos · 1 referencia por marca». */
  summary: string;
  columns: ComparisonColumn[];
  highlightMetricKey: string;
  /** Dirección del orden ya aplicado. La tabla no reordena. */
  highlightSort?: "ascending" | "descending";
  rows: ComparisonRow[];
  /** Texto del badge de la fila `best`. Factual: no es un puntaje. */
  bestRowBadge?: string;
  legend: ComparisonLegendItem[];
  updatedNote: string;
  orderDisclaimer: string;
  footnotes: string[];
};

const buyRel = "sponsored nofollow noopener noreferrer";

export function GuideComparisonTable({
  kicker,
  caption,
  summary,
  columns,
  highlightMetricKey,
  highlightSort = "ascending",
  rows,
  bestRowBadge,
  legend,
  updatedNote,
  orderDisclaimer,
  footnotes,
}: GuideComparisonTableProps) {
  const highlight = columns.find((column) => column.key === highlightMetricKey);
  const max = Math.max(...rows.map((row) => row.highlightAmount), 0);

  return (
    <figure className="min-w-0 max-w-full">
      <figcaption className="flex flex-col items-start gap-1.5 border-b-[3px] border-ink pb-3 md:flex-row md:items-end md:justify-between md:gap-5">
        <span className="min-w-0">
          <span className="mb-1 block text-label font-bold tracking-label text-link uppercase">{kicker}</span>
          <span className="block text-lg font-bold leading-snug text-ink">{caption}</span>
        </span>
        <span className="shrink-0 text-sm text-muted tabular-nums">{summary}</span>
      </figcaption>

      <div className="hidden max-w-full lg:block">
        <table className="w-full table-fixed border-separate border-spacing-0 text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col" className="w-9 bg-ink px-1 py-3 text-center align-bottom font-medium text-on-footer">
                <span className="sr-only">Posición</span>
                <span aria-hidden="true">#</span>
              </th>
              <th scope="col" className="bg-ink px-2 py-3 text-left align-bottom font-medium text-on-footer">
                <HeaderLines title="Producto y presentación" align="left" />
              </th>
              {columns.map((column) => {
                const highlighted = column.key === highlightMetricKey;
                const heading = desktopHeading(column, highlighted, highlightSort);
                return (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={highlighted ? highlightSort : undefined}
                    className={`bg-ink px-1.5 py-3 text-right align-bottom font-medium text-on-footer ${metricWidth(column, highlighted)} ${
                      highlighted ? "border-b-[3px] border-accent" : ""
                    }`}
                  >
                    <HeaderLines title={heading.title} sub={heading.sub} align="right" />
                    {highlighted && column.note ? <span className="sr-only">{column.note}</span> : null}
                  </th>
                );
              })}
              <th scope="col" className="w-[8.25rem] bg-ink px-1.5 py-3 text-center align-bottom font-medium text-on-footer">
                <HeaderLines title="Dónde comprar" align="center" />
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <DesktopRow
                key={row.id}
                row={row}
                columns={columns}
                highlightMetricKey={highlightMetricKey}
                ratio={max > 0 ? row.highlightAmount / max : 0}
                badge={row.best ? bestRowBadge : undefined}
              />
            ))}
          </tbody>
        </table>
      </div>

      <ol className="mt-4 flex list-none flex-col gap-3 p-0 lg:hidden">
        {rows.map((row) => (
          <MobileCard
            key={row.id}
            row={row}
            columns={columns}
            highlightMetricKey={highlightMetricKey}
            highlightLabel={highlight?.label.replace("\n", " ") ?? "Métrica"}
            badge={row.best ? bestRowBadge : undefined}
          />
        ))}
      </ol>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-muted">
        {legend.map((item) =>
          item.kind === "bar" ? (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-6 rounded-full bg-accent" aria-hidden="true" />
              {item.label}
            </span>
          ) : (
            <span key={item.kind} className="inline-flex items-center gap-1.5">
              <SellerChip kind={item.kind} label={chipName(item.kind)} />
              {item.label === chipName(item.kind) ? null : item.label}
            </span>
          ),
        )}
      </div>
      <div className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-muted">
        <p>
          <span className="font-medium text-copy">{updatedNote}</span>
        </p>
        <p>{orderDisclaimer}</p>
        {footnotes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
    </figure>
  );
}

function desktopHeading(
  column: ComparisonColumn,
  highlighted: boolean,
  sort: "ascending" | "descending",
) {
  const phrase = sort === "ascending" ? "de menor a mayor" : "de mayor a menor";
  if (highlighted) {
    const sub = column.unit ? `${column.unit} · ${phrase}` : phrase;
    return { title: column.label.replace(/\n/g, " "), sub };
  }
  const parts = column.label.split("\n");
  if (column.unit) return { title: parts.join(" "), sub: column.unit };
  if (parts.length > 1) return { title: parts[0] ?? column.label, sub: parts.slice(1).join(" ") };
  return { title: column.label, sub: column.note ?? "" };
}

function metricWidth(column: ComparisonColumn, highlighted: boolean) {
  if (highlighted) return "w-[9rem]";
  if (column.unit) return "w-[9.25rem]";
  return "w-[7.25rem]";
}

function HeaderLines({ title, sub = "", align }: { title: string; sub?: string; align: "left" | "right" | "center" }) {
  const alignClass =
    align === "right" ? "items-end text-right" : align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <span className={`flex flex-col justify-end gap-0.5 leading-tight ${alignClass}`}>
      <span className="text-[13px] font-medium whitespace-nowrap">{title}</span>
      <span className="min-h-[1.05em] text-[11px] font-normal whitespace-nowrap text-footer-muted">{sub}</span>
    </span>
  );
}

function DesktopRow({
  row,
  columns,
  highlightMetricKey,
  ratio,
  badge,
}: {
  row: ComparisonRow;
  columns: ComparisonColumn[];
  highlightMetricKey: string;
  ratio: number;
  badge?: string;
}) {
  const best = Boolean(row.best);
  const cell = best ? "border-b border-line bg-pill" : "border-b border-line bg-canvas";
  return (
    <tr>
      <th
        scope="row"
        className={`relative px-1 py-3 text-center align-middle text-[15px] font-medium tabular-nums ${cell} ${
          best ? "font-bold text-ink" : "text-muted"
        }`}
      >
        {best ? <span className="absolute inset-y-0 left-0 w-1 bg-badge" aria-hidden="true" /> : null}
        {row.rank}
      </th>
      <td className={`px-2 py-3 align-middle ${cell}`}>
        <div className="flex min-w-0 items-center gap-2.5">
          {row.logo ? <Logo logo={row.logo} compact /> : null}
          <div className="flex min-w-0 flex-col items-start gap-0.5">
            <a href={row.fichaHref} className="text-[15px] leading-snug font-bold break-words text-ink hover:underline">
              {row.product}
            </a>
            <span className="text-[13px] leading-snug whitespace-nowrap text-muted">{row.presentation}</span>
            {badge ? <BestBadge nowrap>{badge}</BestBadge> : null}
            <span className="mt-1 flex max-w-full flex-wrap items-center gap-x-2 gap-y-1">
              <span className="sr-only">Vendedor: </span>
              <span className="min-w-0 text-[13px] leading-snug font-medium break-words text-ink">{row.seller}</span>
              {row.sellerKind && row.sellerKindLabel ? (
                <SellerChip kind={row.sellerKind} label={row.sellerKindLabel} />
              ) : null}
            </span>
          </div>
        </div>
      </td>
      {columns.map((column) => {
        const highlighted = column.key === highlightMetricKey;
        return (
          <td
            key={column.key}
            className={`px-1.5 py-3 text-right align-middle text-[13px] tabular-nums ${
              highlighted ? (best ? "border-b border-line bg-pill" : "border-b border-line bg-canvas") : `${cell} text-copy`
            }`}
          >
            {highlighted ? (
              <>
                <span className="block text-right text-lg leading-none font-bold whitespace-nowrap text-ink">
                  {row.values[column.key]}
                </span>
                <MetricBar ratio={ratio} best={best} />
              </>
            ) : (
              <span className="block text-right whitespace-nowrap">{row.values[column.key]}</span>
            )}
          </td>
        );
      })}
      <td className={`px-1.5 py-3 align-middle ${cell}`}>
        <div className="flex flex-col items-center gap-1">
          <BuyLink href={row.mercadoLibreHref} label="Ver en ML" />
          <a
            href={row.fichaHref}
            className="inline-flex min-h-11 items-center text-[13px] font-medium whitespace-nowrap text-link underline underline-offset-[3px]"
          >
            Ver ficha
          </a>
        </div>
      </td>
    </tr>
  );
}

function MobileCard({
  row,
  columns,
  highlightMetricKey,
  highlightLabel,
  badge,
}: {
  row: ComparisonRow;
  columns: ComparisonColumn[];
  highlightMetricKey: string;
  highlightLabel: string;
  badge?: string;
}) {
  const secondary = columns.filter((column) => column.key !== highlightMetricKey);
  return (
    <li
      className={`relative grid grid-cols-[minmax(0,1fr)_auto] gap-x-2.5 gap-y-3 rounded-md border p-3.5 md:grid-cols-[minmax(0,1.2fr)_auto_auto] md:items-center md:gap-x-6 md:p-5 ${
        row.best ? "border-badge/50 bg-pill" : "border-line bg-canvas"
      }`}
    >
      <span
        className={`absolute top-0 left-0 flex h-7 w-7 items-center justify-center rounded-tl-md rounded-br-tile text-[13px] font-bold tabular-nums ${
          row.best ? "bg-ink text-on-footer" : "border-r border-b border-line bg-surface text-ink"
        }`}
        aria-label={`Posición ${row.rank}`}
      >
        {row.rank}
      </span>
      <div className="col-span-2 flex min-w-0 items-start gap-3 pl-6 md:col-span-1 md:col-start-1 md:row-start-1">
        {row.logo ? <Logo logo={row.logo} /> : null}
        <div className="flex min-w-0 flex-col items-start gap-0.5">
          {badge ? <BestBadge>{badge}</BestBadge> : null}
          <a href={row.fichaHref} className="text-[15.5px] leading-snug font-bold text-ink hover:underline">
            {row.product}
          </a>
          <span className="text-[12.5px] text-muted">{row.presentation}</span>
          <span className="mt-1 flex flex-wrap items-center gap-1.5">
            <span className="text-[13px] text-copy">{row.seller}</span>
            {row.sellerKind && row.sellerKindLabel ? (
              <SellerChip kind={row.sellerKind} label={row.sellerKindLabel} />
            ) : null}
          </span>
        </div>
      </div>
      <div className="border-t border-line pt-2.5 md:col-start-2 md:row-start-1 md:border-t-0 md:pt-0 md:text-right">
        <span className="mb-0.5 block text-label font-medium tracking-[0.05em] text-muted uppercase">
          {highlightLabel}
        </span>
        <span className="block text-[26px] leading-none font-bold tracking-tight text-ink tabular-nums">
          {row.values[highlightMetricKey]}
        </span>
      </div>
      <dl className="flex flex-col items-end gap-1.5 border-t border-line pt-2.5 text-right tabular-nums md:col-start-3 md:row-start-1 md:border-t-0 md:border-l md:pl-5 md:pt-0">
        {secondary.map((column) => (
          <div key={column.key}>
            <dt className="text-[11.5px] leading-tight text-muted">{columnLabel(column)}</dt>
            <dd className="text-[14.5px] font-medium text-copy">{row.values[column.key]}</dd>
          </div>
        ))}
      </dl>
      <div className="col-span-2 flex items-center gap-3.5 md:col-span-1 md:col-start-1 md:row-start-2">
        <BuyLink href={row.mercadoLibreHref} label="Ver en Mercado Libre" marked />
        <a
          href={row.fichaHref}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium whitespace-nowrap text-link underline underline-offset-[3px]"
        >
          Ver ficha
          <ArrowIcon />
        </a>
      </div>
    </li>
  );
}

function Logo({ logo, compact = false }: { logo: ComparisonLogo; compact?: boolean }) {
  const dark = logo.framed === "dark";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden border ${
        compact ? "h-10 w-14 rounded-xs p-1" : "h-11 w-[60px] rounded-sm p-1"
      } ${dark ? "border-ink bg-ink p-0" : "border-line bg-canvas"}`}
    >
      <Image
        src={logo.src}
        alt=""
        width={logo.width}
        height={logo.height}
        unoptimized
        className={`max-h-full max-w-full object-contain ${dark ? "h-full w-full" : ""}`}
      />
    </span>
  );
}

function BestBadge({ children, nowrap = false }: { children: string; nowrap?: boolean }) {
  return (
    <span
      className={`mt-0.5 inline-flex items-center rounded-xs bg-badge px-2 py-1 text-[11.5px] font-bold tracking-wide text-on-badge uppercase ${
        nowrap ? "whitespace-nowrap px-1.5 py-0.5 text-[11px] tracking-[0.03em]" : ""
      }`}
    >
      {children}
    </span>
  );
}

function SellerChip({ kind, label }: { kind: SellerKind; label: string }) {
  const tone = {
    oficial: "border border-badge/40 bg-pill text-pill-ink",
    "opcion-oficial": "border border-dashed border-badge bg-canvas text-pill-ink md:border-solid md:bg-pill",
    revendedor: "border border-line bg-surface text-copy",
    "oficial-revendedor": "border border-line bg-surface text-copy",
  }[kind];
  return (
    <span
      className={`inline-flex max-w-full items-center gap-1 rounded-full px-2 py-1 text-label leading-none font-medium md:shrink-0 md:whitespace-nowrap md:py-0.5 ${tone}`}
    >
      {kind === "oficial" ? <StoreIcon /> : null}
      {label}
    </span>
  );
}

function chipName(kind: SellerKind) {
  if (kind === "oficial") return "Tienda oficial";
  if (kind === "opcion-oficial") return "Opción tienda oficial";
  if (kind === "oficial-revendedor") return "Tienda oficial · revendedor";
  return "Revendedor";
}

function columnLabel(column: ComparisonColumn) {
  const label = column.label.replace("\n", " ");
  return column.unit ? `${label} ${column.unit}` : label;
}

function MetricBar({ ratio, best }: { ratio: number; best: boolean }) {
  const width = `${Math.max(0, Math.min(100, ratio * 100)).toFixed(1)}%`;
  return (
    <span className="mt-1.5 block h-[5px] overflow-hidden rounded-full bg-line" aria-hidden="true">
      <span className={`block h-full rounded-full ${best ? "bg-badge" : "bg-muted/55"}`} style={{ width }} />
    </span>
  );
}

function BuyLink({ href, label, marked = false }: { href: string; label: string; marked?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel={buyRel}
      className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-sm bg-primary px-2.5 text-sm font-medium whitespace-nowrap text-on-primary hover:bg-primary-hover md:w-auto lg:w-full"
    >
      {marked ? (
        <span className="rounded-xs bg-ml px-1 py-0.5 text-[10px] font-bold text-ml-ink" aria-hidden="true">
          ML
        </span>
      ) : null}
      {label}
      <ExternalIcon />
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  );
}

function StoreIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d="M3 9l1.5-5h15L21 9" />
      <path d="M4 9v11h16V9" />
      <path d="M9 20v-6h6v6" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M7 17L17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}
