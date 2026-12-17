"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { libraryPages, primaryNav } from "@/lib/site";

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const focusAfterClose = useRef<"button" | "main">("button");
  const titleId = useId();
  const institutional = libraryPages.filter((page) => page.footer);

  useEffect(() => {
    if (!open) return;

    const button = buttonRef.current;
    const main = document.getElementById("contenido");
    const footer = document.getElementById("pie");
    if (main) main.inert = true;
    if (footer) footer.inert = true;

    const panel = panelRef.current;
    const firstLink = panel?.querySelector<HTMLElement>("a");
    firstLink?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        focusAfterClose.current = "button";
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const links = panel
        ? Array.from(panel.querySelectorAll<HTMLElement>("a"))
        : [];
      const items = button ? [button, ...links] : links;
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      if (main) main.inert = false;
      if (footer) footer.inert = false;
      const target = focusAfterClose.current;
      focusAfterClose.current = "button";
      if (target === "main") {
        document.getElementById("contenido")?.focus();
      } else {
        button?.focus();
      }
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="inline-flex size-11 items-center justify-center text-ink"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      <div
        id="menu-mobile"
        ref={panelRef}
        role="dialog"
        aria-modal={open}
        aria-labelledby={titleId}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 z-20 overflow-y-auto bg-bg px-5 py-6 lg:hidden"
        style={{ top: "var(--header-h)" }}
      >
        <h2 id={titleId} className="sr-only">
          Menú
        </h2>
        <nav aria-label="Principal">
          <ul className="border-t border-line">
            {primaryNav.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  className="flex min-h-12 items-center font-display text-2xl tracking-tight"
                  onClick={() => {
                    focusAfterClose.current = "main";
                    setOpen(false);
                  }}
                >
                  {item.label}
                  {item.hint ? <span className="sr-only"> {item.hint}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Institucional" className="mt-8">
          <p className="text-sm font-semibold text-primary">El medio</p>
          <ul className="mt-2">
            {institutional.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center text-base text-ink underline decoration-primary/30 underline-offset-4"
                  onClick={() => {
                    focusAfterClose.current = "main";
                    setOpen(false);
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
