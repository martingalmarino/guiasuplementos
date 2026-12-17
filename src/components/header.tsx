"use client";

import { mainNav, site } from "@/config/site";
import type { SearchItem } from "@/data/search";
import { fold } from "@/lib/format";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type DrawerLink = {
  href: string;
  label: string;
  detail?: string;
};

type HeaderProps = {
  items: SearchItem[];
  categories: DrawerLink[];
  brands: DrawerLink[];
  guides: DrawerLink[];
};

export function SiteHeader(props: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panel?.querySelector<HTMLElement>("[data-drawer-close]")?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open]);

  return (
    <HeaderChrome
      pathname={pathname}
      menu={
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink motion-safe:transition hover:border-forest"
          aria-expanded={open}
          aria-controls="site-drawer"
          onClick={() => setOpen(true)}
        >
          <MenuIcon />
          <span className="sr-only">Abrir menú</span>
        </button>
      }
      search={<SearchField items={props.items} />}
      drawer={
        open ? (
          <div className="fixed inset-0 z-50">
            <button
              type="button"
              className="absolute inset-0 bg-ink/45"
              aria-label="Cerrar menú"
              onClick={() => setOpen(false)}
            />
            <div
              ref={panelRef}
              id="site-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="drawer-title"
              className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-paper shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <div>
                  <p id="drawer-title" className="font-serif text-2xl tracking-tight">
                    Explorar
                  </p>
                  <p className="text-sm text-muted">{site.name}</p>
                </div>
                <button
                  type="button"
                  data-drawer-close
                  className="grid size-11 place-items-center rounded-full border border-line"
                  onClick={() => setOpen(false)}
                >
                  <span className="sr-only">Cerrar menú</span>
                  <CloseIcon />
                </button>
              </div>
              <div
                className="flex-1 overflow-y-auto px-5 py-6"
                onClick={(event) => {
                  const target = event.target;
                  if (target instanceof Element && target.closest("a")) setOpen(false);
                }}
              >
                <DrawerGroup title="Secciones">
                  {mainNav.map((item) => (
                    <Link key={item.href} href={item.href} className="block py-2 text-lg">
                      {item.label}
                    </Link>
                  ))}
                </DrawerGroup>
                <DrawerGroup title="Tipos de suplementos">
                  {props.categories.map((item) => (
                    <DrawerItem key={item.href} item={item} />
                  ))}
                </DrawerGroup>
                <DrawerGroup title="Marcas">
                  {props.brands.map((item) => (
                    <DrawerItem key={item.href} item={item} />
                  ))}
                  <Link href="/marcas" className="mt-2 inline-block text-sm font-medium text-forest">
                    Ver todas
                  </Link>
                </DrawerGroup>
                <DrawerGroup title="Guías de Mercado Libre">
                  {props.guides.map((item) => (
                    <DrawerItem key={item.href} item={item} />
                  ))}
                </DrawerGroup>
                <DrawerGroup title="El portal">
                  <Link href="/metodologia" className="block py-2">
                    Metodología de análisis
                  </Link>
                  <Link href="/descargo" className="block py-2">
                    Descargo informativo
                  </Link>
                </DrawerGroup>
              </div>
            </div>
          </div>
        ) : null
      }
    />
  );
}

export function HeaderFallback() {
  return (
    <HeaderChrome
      pathname=""
      menu={
        <span
          aria-hidden
          className="grid size-11 place-items-center rounded-full border border-line bg-card"
        >
          <MenuIcon />
        </span>
      }
      search={<SearchShell />}
    />
  );
}

function HeaderChrome({
  pathname,
  menu,
  search,
  drawer,
}: {
  pathname: string;
  menu: ReactNode;
  search: ReactNode;
  drawer?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper">
      <div className="h-1 bg-forest" />
      <div className="mx-auto grid max-w-[1120px] grid-cols-[1fr_auto] items-center gap-x-3 gap-y-3 px-5 py-3 sm:px-8 lg:grid-cols-[auto_minmax(0,1fr)_16rem_auto] lg:gap-x-8">
        <Logo />
        <nav className="hidden items-center gap-6 lg:col-start-2 lg:row-start-1 lg:flex" aria-label="Principal">
          {mainNav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-tight ${active ? "text-forest" : "text-ink-soft hover:text-ink"}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="col-span-2 row-start-2 lg:col-span-1 lg:col-start-3 lg:row-start-1">{search}</div>
        <div className="col-start-2 row-start-1 justify-self-end lg:col-start-4">{menu}</div>
      </div>
      {drawer}
    </header>
  );
}

function Logo() {
  return (
    <Link href="/" className="col-start-1 row-start-1 flex items-center gap-2.5 rounded-full">
      <span className="grid size-10 place-items-center rounded-xl bg-forest font-serif text-sm text-paper">
        {site.mark}
      </span>
      <span className="font-serif text-[1.35rem] leading-none tracking-tight text-ink">
        {site.name}
      </span>
    </Link>
  );
}

function SearchField({ items }: { items: SearchItem[] }) {
  const router = useRouter();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const needle = fold(query.trim());
  const matches = needle
    ? items.filter((item) => item.haystack.includes(needle)).slice(0, 6)
    : [];

  function go(href: string) {
    setOpen(false);
    router.push(href);
  }

  return (
    <div className="relative">
      <form action="/buscar" method="get" role="search">
        <label htmlFor="busqueda" className="sr-only">
          Buscar suplementos, marcas y guías
        </label>
        <input
          id="busqueda"
          name="q"
          value={query}
          autoComplete="off"
          placeholder="Buscá creatina, marcas, guías…"
          role="combobox"
          className="h-11 w-full rounded-full border border-line bg-card px-4 text-sm text-ink outline-none placeholder:text-muted focus:border-forest"
          aria-autocomplete="list"
          aria-controls={listId}
          aria-expanded={open && matches.length > 0}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (!open || matches.length === 0) return;
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActive((current) => (current + 1) % matches.length);
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((current) => (current - 1 + matches.length) % matches.length);
            } else if (event.key === "Enter" && matches[active]) {
              event.preventDefault();
              go(matches[active].href);
            } else if (event.key === "Escape") {
              setOpen(false);
            }
          }}
        />
      </form>
      {open && matches.length > 0 ? (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-line bg-card shadow-[0_18px_40px_-24px_rgba(22,24,21,0.45)]"
        >
          {matches.map((item, index) => (
            <li key={item.href} role="option" aria-selected={index === active}>
              <Link
                href={item.href}
                className={`block px-4 py-3 ${index === active ? "bg-moss" : "hover:bg-paper"}`}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActive(index)}
                onClick={() => setOpen(false)}
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest">
                  {item.type}
                </span>
                <span className="mt-0.5 block text-sm font-medium text-ink">{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function SearchShell() {
  return (
    <div className="h-11 rounded-full border border-line bg-card" aria-hidden />
  );
}

function DrawerGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-7">
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{title}</h2>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function DrawerItem({ item }: { item: DrawerLink }) {
  return (
    <Link href={item.href} className="block border-b border-line/80 py-3 last:border-b-0">
      <span className="block text-[15px] font-medium text-ink">{item.label}</span>
      {item.detail ? <span className="mt-0.5 block text-sm text-muted">{item.detail}</span> : null}
    </Link>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}
