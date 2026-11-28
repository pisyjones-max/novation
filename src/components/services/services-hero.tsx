import Link from "next/link";
import { allDirections } from "@/lib/services";

export function ServicesHero() {
  return (
    <section className="s-hero">
      <div className="wrap">
        <div className="s-hero-top">
          <h1>
            <span className="row">
              <span>Всё, что нужно,</span>
            </span>
            <span className="row">
              <span>
                чтобы вас <span className="signal">нашли</span>
              </span>
            </span>
          </h1>
          <div className="s-count" aria-hidden="true">
            {String(allDirections.length).padStart(2, "0")}
            <sup>направлений</sup>
          </div>
        </div>

        <div className="s-intro">
          <p className="lead">
            Выстраиваем каналы привлечения клиентов в одну связку — от карточки на Яндекс Картах до рекламы, маркетплейсов и автоматизации.
          </p>
          <p>Начинаем с приоритетного направления — Яндекс Бизнеса — и подключаем остальные каналы там, где они окупаются.</p>
        </div>

        <nav className="s-index" aria-label="Направления">
          {allDirections.map((d, i) => (
            <Link key={d.id} href={`#${d.id}`} className={d.priority ? "prio" : undefined}>
              <small>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span aria-hidden="true">↓</span>
              </small>
              <b>{d.title}</b>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
