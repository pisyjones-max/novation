import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { AvitoStage } from "@/components/ui/scenes";

function Ticks({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ul className="ticks">
      {items.map(([t, d]) => (
        <li key={t}>
          <div>
            <b>{t}</b>
            <span>{d}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function AvitoSection() {
  return (
    <section className="section pt-0" id="avito">
      <div className="wrap">
        <div className="split">
          <div className="reveal">
            <Eyebrow>Авито и привлечение клиентов</Eyebrow>
            <h2>
              Авито, который <span className="mark">приводит заявки</span>, а не просто висит
            </h2>
            <p className="lead">
              Выстраиваем Авито как полноценный канал продаж: от упаковки профиля и объявлений до продвижения и быстрой обработки обращений.
            </p>
            <Ticks
              items={[
                ["Упаковка и тексты", "Профиль, фото и объявления, которые продают без лишних вопросов"],
                ["Массовое размещение", "Автозагрузка и структура объявлений под разные запросы и города"],
                ["Продвижение и бюджет", "Платные услуги Авито — там, где они окупаются"],
              ]}
            />
            <Link href="/services#avito" className="link-arrow">
              Как мы работаем с Авито →
            </Link>
          </div>
          <AvitoStage className="reveal d2" />
        </div>
      </div>
    </section>
  );
}

export function SitesSection() {
  return (
    <section className="section pt-0" id="sites">
      <div className="wrap">
        <div className="split rev">
          <div className="reveal">
            <Eyebrow>Сайты и интернет-магазины</Eyebrow>
            <h2>
              Сайт — это <span className="signal">продавец</span>, который работает 24/7
            </h2>
            <p className="lead">
              Проектируем и разрабатываем сайты, лендинги и интернет-магазины, где каждый экран ведёт к заявке или покупке.
            </p>
            <Ticks
              items={[
                ["Лендинги и корпоративные сайты", "Чёткий оффер, структура под ваш продукт и быстрые формы связи"],
                ["Интернет-магазины", "Каталог, корзина, оплата, доставка и интеграции с учётом"],
                ["Готовность к рекламе и SEO", "Аналитика, скорость и адаптивность — с первого дня"],
              ]}
            />
            <Link href="/services#sites" className="link-arrow">
              Подробнее о разработке →
            </Link>
          </div>
          <div className="devices reveal d2" aria-hidden="true">
            <div className="browser">
              <div className="browser-bar">
                <i />
                <i />
                <i />
                <span className="url">your-business.ru</span>
              </div>
              <div className="browser-body">
                <div className="bb-hero" />
                <div className="bb-grid">
                  <div className="bb-prod" />
                  <div className="bb-prod" />
                </div>
                <div className="bb-grid">
                  <div className="bb-prod" />
                  <div className="bb-prod" />
                </div>
              </div>
            </div>
            <div className="phone">
              <div className="phone-screen">
                <div className="p-img" />
                <div className="p-line" />
                <div className="p-line w-[60%]" />
                <div className="p-btn" />
              </div>
            </div>
            <div className="cart-badge">
              <span className="ci">✓</span>Заказ оформлен
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
