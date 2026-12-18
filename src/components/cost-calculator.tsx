"use client";

import { useId, useState } from "react";

const DISCLAIMER =
  "Esta calculadora compara precios por unidad comercial (5 g y 150 g); no indica ni prescribe una dosis de consumo.";

function parseAmount(raw: string) {
  const trimmed = raw.trim().replace(/\s/g, "").replace(/^\$/, "");
  if (!trimmed) return null;
  let normalized = trimmed;
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(trimmed)) normalized = trimmed.replace(/\./g, "").replace(",", ".");
  else if (/^\d+(,\d+)?$/.test(trimmed)) normalized = trimmed.replace(",", ".");
  else if (!/^\d+(\.\d+)?$/.test(trimmed)) return null;
  const value = Number(normalized);
  if (!Number.isFinite(value) || value <= 0) return null;
  return value;
}

function formatArs(value: number) {
  const formatted = new Intl.NumberFormat("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
  return `$${formatted}`;
}

export function CostCalculator() {
  const baseId = useId();
  const [precio, setPrecio] = useState("");
  const [gramos, setGramos] = useState("");
  const [porciones, setPorciones] = useState("");
  const [gramosPorcion, setGramosPorcion] = useState("");
  const [assisted, setAssisted] = useState(false);

  const precioValor = parseAmount(precio);
  const gramosDirectos = parseAmount(gramos);
  const porcionesValor = parseAmount(porciones);
  const porcionValor = parseAmount(gramosPorcion);
  const gramosValor =
    assisted && porcionesValor !== null && porcionValor !== null ? porcionesValor * porcionValor : gramosDirectos;
  const ready = precioValor !== null && gramosValor !== null;
  const touched = assisted
    ? precio.trim() !== "" || porciones.trim() !== "" || gramosPorcion.trim() !== ""
    : precio.trim() !== "" || gramos.trim() !== "";

  const fieldClass =
    "mt-1 h-11 w-full rounded-sm border border-line bg-canvas px-3 text-base text-ink outline-none";

  return (
    <form
      className="rounded-md border border-line bg-surface p-4"
      aria-label="Calculadora de costo por 5 g"
      onSubmit={(event) => event.preventDefault()}
    >
      <p className="text-base font-bold text-ink">Calculá otro envase</p>
      <p className="mt-2 text-sm leading-6 text-copy">{DISCLAIMER}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink" htmlFor={`${baseId}-precio`}>
          Precio del envase, en pesos
          <input
            id={`${baseId}-precio`}
            className={fieldClass}
            inputMode="decimal"
            autoComplete="off"
            value={precio}
            onChange={(event) => setPrecio(event.target.value)}
          />
        </label>
        {assisted ? (
          <>
            <label className="block text-sm font-medium text-ink" htmlFor={`${baseId}-porciones`}>
              Porciones del envase
              <input
                id={`${baseId}-porciones`}
                className={fieldClass}
                inputMode="decimal"
                autoComplete="off"
                value={porciones}
                onChange={(event) => setPorciones(event.target.value)}
              />
            </label>
            <label className="block text-sm font-medium text-ink" htmlFor={`${baseId}-porcion`}>
              Gramos de monohidrato por porción
              <input
                id={`${baseId}-porcion`}
                className={fieldClass}
                inputMode="decimal"
                autoComplete="off"
                value={gramosPorcion}
                onChange={(event) => setGramosPorcion(event.target.value)}
              />
            </label>
          </>
        ) : (
          <label className="block text-sm font-medium text-ink" htmlFor={`${baseId}-gramos`}>
            Gramos de creatina monohidrato del envase
            <input
              id={`${baseId}-gramos`}
              className={fieldClass}
              inputMode="decimal"
              autoComplete="off"
              value={gramos}
              onChange={(event) => setGramos(event.target.value)}
            />
          </label>
        )}
      </div>
      <label className="mt-4 flex min-h-11 items-center gap-3 text-sm leading-6 text-copy" htmlFor={`${baseId}-modo`}>
        <input
          id={`${baseId}-modo`}
          type="checkbox"
          className="size-4 accent-primary"
          checked={assisted}
          onChange={(event) => setAssisted(event.target.checked)}
        />
        Calcular los gramos con porciones × gramos de monohidrato por porción
      </label>
      {ready ? (
        <dl className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
          <div>
            <dt className="text-sm text-muted">Costo por 5 g</dt>
            <dd className="text-xl font-bold text-ink">{formatArs((precioValor * 5) / gramosValor)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Costo por 150 g</dt>
            <dd className="text-xl font-bold text-ink">{formatArs((precioValor * 150) / gramosValor)}</dd>
          </div>
        </dl>
      ) : null}
      {touched && !ready ? (
        <p className="mt-4 text-sm font-medium text-ink" role="alert">
          Ingresá un precio y una cantidad de gramos mayores a cero.
        </p>
      ) : null}
    </form>
  );
}
