const items = ["Яндекс Бизнес", "Авито", "Сайты", "Интернет-магазины", "Яндекс Директ", "VK Ads", "Маркетплейсы", "SEO", "Автоматизация"];

/** Бесшовная лента: набор выводится дважды, анимация сдвигает трек на 50% — без JS. */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((k) => items.map((t) => <span key={`${k}-${t}`}>{t}</span>))}
      </div>
    </div>
  );
}
