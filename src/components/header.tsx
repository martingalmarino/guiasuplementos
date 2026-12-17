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
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const searchOpen = searchPath === pathname;
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panel?.querySelector<HTMLElement>("[data-drawer-close]")?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuPath(null);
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
          className="grid size-11 place-items-center rounded-sm border border-line bg-canvas text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="site-drawer"
          onClick={() => {
            setSearchPath(null);
            setMenuPath(pathname);
          }}
        >
          <MenuIcon />
          <span className="sr-only">Abrir menú</span>
        </button>
      }
      search={<SearchField items={props.items} id="busqueda" />}
      mobileSearch={
        searchOpen ? (
          <SearchField items={props.items} id="busqueda-mobile" autoFocus />
        ) : null
      }
      searchToggle={
        <button
          type="button"
          className="grid size-11 place-items-center rounded-sm border border-line bg-canvas text-ink lg:hidden"
          aria-expanded={searchOpen}
          aria-controls="busqueda-mobile"
          onClick={() => setSearchPath((current) => (current === pathname ? null : pathname))}
        >
          <SearchIcon />
          <span className="sr-only">{searchOpen ? "Cerrar búsqueda" : "Abrir búsqueda"}</span>
        </button>
      }
      drawer={
        open ? (
          <div className="fixed inset-0 z-50">
            <button
              type="button"
              className="absolute inset-0 bg-ink/45"
              aria-label="Cerrar menú"
              onClick={() => setMenuPath(null)}
            />
            <div
              ref={panelRef}
              id="site-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="drawer-title"
              className="absolute top-0 left-0 flex h-full w-full max-w-md flex-col bg-canvas shadow-[0_0_32px_rgba(17,17,17,0.12)]"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <div>
                  <p id="drawer-title" className="text-2xl font-bold tracking-tight text-ink">
                    Explorar
                  </p>
                  <p className="text-sm text-muted">{site.name}</p>
                </div>
                <button
                  type="button"
                  data-drawer-close
                  className="grid size-11 place-items-center rounded-sm border border-line"
                  onClick={() => setMenuPath(null)}
                >
                  <span className="sr-only">Cerrar menú</span>
                  <CloseIcon />
                </button>
              </div>
              <div
                className="flex-1 overflow-y-auto px-5 py-6"
                onClick={(event) => {
                  const target = event.target;
                  if (target instanceof Element && target.closest("a")) setMenuPath(null);
                }}
              >
                <DrawerGroup title="Secciones">
                  {mainNav.map((item) => (
                    <Link key={item.href} href={item.href} className="flex min-h-11 items-center text-lg text-ink">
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
                  <Link href="/marcas" className="mt-1 inline-flex min-h-11 items-center text-sm font-medium text-link">
                    Ver todas
                  </Link>
                </DrawerGroup>
                <DrawerGroup title="Guías de Mercado Libre">
                  {props.guides.map((item) => (
                    <DrawerItem key={item.href} item={item} />
                  ))}
                </DrawerGroup>
                <DrawerGroup title="El portal">
                  <Link href="/metodologia" className="flex min-h-11 items-center text-ink">
                    Metodología de análisis
                  </Link>
                  <Link href="/descargo" className="flex min-h-11 items-center text-ink">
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
        <span aria-hidden className="grid size-11 place-items-center rounded-sm border border-line bg-canvas lg:hidden">
          <MenuIcon />
        </span>
      }
      search={<SearchShell />}
      searchToggle={
        <span aria-hidden className="grid size-11 place-items-center rounded-sm border border-line bg-canvas lg:hidden">
          <SearchIcon />
        </span>
      }
    />
  );
}

function HeaderChrome({
  pathname,
  menu,
  search,
  mobileSearch,
  searchToggle,
  drawer,
}: {
  pathname: string;
  menu: ReactNode;
  search: ReactNode;
  mobileSearch?: ReactNode;
  searchToggle: ReactNode;
  drawer?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="mx-auto flex max-w-[1120px] items-center gap-2 px-4 py-2 sm:px-8 lg:gap-8">
        {menu}
        <Logo />
        <nav className="hidden items-center gap-5 lg:flex lg:flex-1" aria-label="Principal">
          {mainNav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-11 items-center border-b-2 text-sm font-medium ${active ? "border-accent text-ink" : "border-transparent text-copy hover:text-ink"}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto hidden w-72 lg:block">{search}</div>
        <div className="ml-auto lg:hidden">{searchToggle}</div>
      </div>
      {mobileSearch ? <div className="border-t border-line px-4 py-3 lg:hidden">{mobileSearch}</div> : null}
      {drawer}
    </header>
  );
}

function Logo() {
  return (
    <Link href="/" className="flex min-h-11 items-center gap-2 rounded-sm">
      <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-accent text-sm font-bold text-on-accent">
        {site.mark}
      </span>
      <span className="text-[15px] font-bold leading-none tracking-tight text-ink sm:text-lg">
        {site.name}
      </span>
    </Link>
  );
}

function SearchField({
  items,
  id,
  autoFocus = false,
}: {
  items: SearchItem[];
  id: string;
  autoFocus?: boolean;
}) {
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
        <label htmlFor={id} className="sr-only">
          Buscar suplementos, marcas y guías
        </label>
        <input
          id={id}
          name="q"
          value={query}
          autoFocus={autoFocus}
          autoComplete="off"
          placeholder="Buscá creatina, marcas, guías…"
          role="combobox"
          className="h-11 w-full rounded-sm border border-line bg-canvas px-4 text-sm text-ink placeholder:text-muted"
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
          className="absolute z-20 mt-2 w-full overflow-hidden rounded-md border border-line bg-canvas shadow-[0_8px_24px_rgba(17,17,17,0.08)]"
        >
          {matches.map((item, index) => (
            <li key={item.href} role="option" aria-selected={index === active}>
              <Link
                href={item.href}
                className={`block min-h-11 px-4 py-2 ${index === active ? "bg-surface" : "hover:bg-surface"}`}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActive(index)}
                onClick={() => setOpen(false)}
              >
                <span className="text-label font-medium uppercase tracking-label text-link">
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
  return <div className="h-11 rounded-sm border border-line bg-canvas" aria-hidden />;
}

function DrawerGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-7">
      <h2 className="text-label font-medium uppercase tracking-label text-muted">{title}</h2>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function DrawerItem({ item }: { item: DrawerLink }) {
  return (
    <Link href={item.href} className="flex min-h-11 flex-col justify-center border-b border-line py-2 last:border-b-0">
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

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16.5 20 20.5" strokeLinecap="round" />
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
