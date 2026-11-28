"use client";

import { useEffect, useRef } from "react";
import { subnavItems } from "@/lib/services";

/** Липкая навигация по направлениям; подсвечивает секцию в центре экрана. */
export function ServicesSubnav() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const links = Array.from(root.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
    const byId = new Map(links.map((a) => [a.getAttribute("href")!.slice(1), a]));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          links.forEach((a) => {
            a.classList.remove("current");
            a.removeAttribute("aria-current");
          });
          const link = byId.get(e.target.id);
          if (!link) return;
          link.classList.add("current");
          link.setAttribute("aria-current", "true");
          const bar = link.parentElement;
          if (bar) {
            const target = link.offsetLeft - bar.clientWidth / 2 + link.clientWidth / 2;
            bar.scrollTo({ left: target, behavior: "smooth" }); // только панель, страница не прыгает
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    byId.forEach((_, id) => {
      const s = document.getElementById(id);
      if (s) io.observe(s);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="wrap subnav" ref={root}>
      <nav className="subnav-inner" aria-label="Быстрый переход к направлению">
        {subnavItems.map((i) => (
          <a key={i.id} href={`#${i.id}`}>
            {i.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
