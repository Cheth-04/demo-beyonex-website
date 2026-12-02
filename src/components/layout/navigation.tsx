"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type NavItem = { label: string; href: string };

function NavLinks({ items, pathname, onNavigate }: {
  items: NavItem[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return items.map(({ href, label }) => {
    const isCurrent = pathname === href;
    const isSection = href !== "/" && pathname.startsWith(`${href}/`);

    return (
      <Link
        aria-current={isCurrent ? "page" : undefined}
        className={isCurrent || isSection ? "nav-link active" : "nav-link"}
        href={href}
        key={href}
        onClick={onNavigate}
      >
        {label}
      </Link>
    );
  });
}

function MobileNavigation({ items, pathname }: { items: NavItem[]; pathname: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }

    function closeOnOutsideClick(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (!panel.current?.contains(event.target) && !toggle.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [open]);

  return (
    <div className="mobile-menu">
      <button
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        ref={toggle}
        type="button"
      >
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
      <div id="mobile-navigation" ref={panel} inert={!open}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.nav
              aria-label="Main"
              className="mobile-panel"
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.16 }}
            >
              <NavLinks items={items} pathname={pathname} onNavigate={() => setOpen(false)} />
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Navigation({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <>
      <nav className="desktop-nav" aria-label="Main">
        <NavLinks items={items} pathname={pathname} />
      </nav>
      <MobileNavigation key={pathname} items={items} pathname={pathname} />
    </>
  );
}
