import { ButtonLink } from "@/components/ui/button";
import { MapCard } from "@/components/ui/scenes";

const features = [
  ["Карточка компании", "Оформление, фото, услуги, прайс и витрина товаров"],
  ["Продвижение", "Реклама в Поиске, на Картах и в сервисах Яндекса"],
  ["Работа с отзывами", "Регламент ответов и сбора обратной связи"],
  ["Аналитика", "Понятные отчёты: сколько людей увидели и обратились"],
] as const;

export function YandexStage() {
  return (
    <section className="section" id="yandex">
      <div className="stage section">
        <div className="wrap">
          <div className="stage-grid">
            <div className="reveal">
              <div className="badge-key">
                <b>Ключевой продукт</b> Яндекс Бизнес
              </div>
              <h2>
                Вас ищут рядом. <em>Пусть находят вас</em>, а не конкурентов
              </h2>
              <p className="lead">
                Люди выбирают компанию прямо в Поиске и на Картах. Мы делаем так, чтобы ваша карточка была заметной, полной и вызывала доверие — и приводила звонки, маршруты и заявки.
              </p>
              <ul className="feature-list">
                {features.map(([t, d]) => (
                  <li key={t}>
                    <b>{t}</b>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink href="/services#yandex-business" variant="lime" arrow>
                Подробнее о Яндекс Бизнесе
              </ButtonLink>
            </div>
            <MapCard className="reveal d2" />
          </div>
        </div>
      </div>
    </section>
  );
}
