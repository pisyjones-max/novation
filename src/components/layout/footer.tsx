import Link from "next/link";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-big" aria-hidden="true">
          novation<span>.</span>
        </div>
        <div className="footer-row">
          <span>© 2026 Novation. Digital-агентство</span>
          <span>
            <a href={site.phone.href}>{site.phone.display}</a> · <a href={`mailto:${site.email}`}>{site.email}</a>
          </span>
          <nav aria-label="Навигация в подвале">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/privacy">Политика конфиденциальности</Link>
        </div>
      </div>
    </footer>
  );
}
