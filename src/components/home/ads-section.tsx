import { SectionHead } from "@/components/ui/section-head";

export function AdsSection() {
  return (
    <section className="section pt-0" id="ads">
      <div className="wrap">
        <SectionHead
          eyebrow="Реклама"
          title={
            <>
              Платный трафик,
              <br />
              который считают
            </>
          }
        >
          Настраиваем рекламу под цель бизнеса — заявки, звонки, продажи — и регулярно оптимизируем по данным, а не по ощущениям.
        </SectionHead>
        <div className="duo">
          <article className="ad-card direct reveal">
            <svg className="ad-visual" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="90" fill="none" stroke="#fc3f1d" strokeOpacity=".18" strokeWidth="1.5" />
              <circle cx="100" cy="100" r="60" fill="none" stroke="#fc3f1d" strokeOpacity=".3" strokeWidth="1.5" />
              <circle cx="100" cy="100" r="28" fill="#fc3f1d" />
            </svg>
            <div>
              <span className="chip">
                <i className="bg-yandex" />
                Яндекс Директ
              </span>
              <h3>Ловим спрос в момент поиска</h3>
              <p>Поиск, РСЯ, товарная реклама и ретаргетинг. Показываемся тем, кто уже ищет ваш продукт.</p>
              <div className="serp" aria-hidden="true">
                <div>
                  <small>РЕКЛАМА</small>Ваша компания<i />
                </div>
                <div>
                  <small>САЙТ</small>
                  <i />
                </div>
                <div>
                  <small>САЙТ</small>
                  <i />
                </div>
              </div>
            </div>
            <div className="ad-tags">
              <span>Поиск</span>
              <span>РСЯ</span>
              <span>Товарные кампании</span>
              <span>Мастер кампаний</span>
            </div>
          </article>

          <article className="ad-card vk reveal d2">
            <svg className="ad-visual" viewBox="0 0 200 200" aria-hidden="true">
              <rect x="30" y="30" width="140" height="140" rx="40" fill="none" stroke="#d6ff4a" strokeOpacity=".5" strokeWidth="1.5" transform="rotate(12 100 100)" />
              <rect x="60" y="60" width="80" height="80" rx="24" fill="#d6ff4a" transform="rotate(12 100 100)" />
            </svg>
            <div>
              <span className="chip on-vk">
                <i className="bg-lime" />
                VK Ads
              </span>
              <h3>Формируем спрос там, где люди проводят время</h3>
              <p>Таргет по интересам и аудиториям ВКонтакте, Одноклассников и партнёрской сети. Для запусков, акций и узнаваемости.</p>
              <div className="feed" aria-hidden="true">
                <div />
                <div />
                <div />
              </div>
            </div>
            <div className="ad-tags">
              <span>Таргетинг</span>
              <span>Лид-формы</span>
              <span>Ретаргетинг</span>
              <span>Сообщество</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
