"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Клиентские эффекты без разметки: появление блоков при прокрутке и параллакс hero. */
export function PageEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal:not(.in), .process:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const orbit = document.querySelector<HTMLElement>(".orbit");
    if (!orbit || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = orbit.querySelectorAll<HTMLElement>(".float-card");
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / innerWidth - 0.5) * 2;
        const y = (e.clientY / innerHeight - 0.5) * 2;
        cards.forEach((c, i) => {
          const k = (i + 1) * 5;
          c.style.translate = `${x * k}px ${y * k}px`;
        });
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [pathname]);

  return null;
}
