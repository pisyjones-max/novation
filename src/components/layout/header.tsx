"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/button";

const isActive = (pathname: string, href: string) => {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
};

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // body.menu-open управляет бургером, шторкой и блокировкой прокрутки
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={cn("header", scrolled && "scrolled")}>
        <div className="wrap">
          <Link href="/" className="logo" aria-label="Novation — на главную" onClick={close}>
            <span className="logo-mark" />
            novation
          </Link>
          <nav className="nav" aria-label="Основная навигация">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(isActive(pathname, item.href) && "active")}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-cta">
            <a href={site.phone.href} className="header-phone">
              {site.phone.display}
            </a>
            <ButtonLink href="/#contacts" arrow>
              Обсудить проект
            </ButtonLink>
            <button
              type="button"
              className="burger"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className="mobile-menu" id="mobile-menu" inert={!open} aria-hidden={!open}>
        <nav aria-label="Мобильная навигация">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={close}>
              {item.label}
            </Link>
          ))}
        </nav>
        <ButtonLink href="/#contacts" variant="lime" size="lg" arrow onClick={close}>
          Обсудить проект
        </ButtonLink>
      </div>
    </>
  );
}
