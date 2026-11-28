import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Marquee } from "./marquee";

function Orbit() {
  return (
    <div className="orbit" aria-hidden="true">
      <div className="orbit-ring" />
      <div className="orbit-core" />
      <div className="orbit-ring r2" />

      <div className="float-card fc-1">
        <div className="fc-head">
          <span className="pin size-[26px]" />
          <span>
            Яндекс Карты<span className="fc-sub">Карточка компании</span>
          </span>
        </div>
        <div className="skel w-[90%]" />
        <div className="skel w-[60%]" />
      </div>
      <div className="float-card fc-2">
        <div className="fc-head">
          <span className="fc-ico bg-avito">A</span>
          <span>
            Авито<span className="fc-sub">Новое сообщение</span>
          </span>
        </div>
        <div className="skel w-[80%]" />
      </div>
      <div className="float-card fc-3">
        <div className="fc-head">
          <span className="fc-ico bg-ink">◎</span>
          <span>
            Обращения<span className="fc-sub">Все каналы в одном месте</span>
          </span>
        </div>
        <div className="fc-bar">
          <i className="h-[30%]" />
          <i className="h-[45%]" />
          <i className="on h-[55%]" />
          <i className="h-[50%]" />
          <i className="on h-[72%]" />
          <i className="hl h-full" />
        </div>
      </div>
      <div className="float-card fc-4">
        <div className="fc-head">
          <span className="fc-ico bg-yandex">Я</span>Директ
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <Eyebrow>Digital-агентство полного цикла</Eyebrow>
            <h1 className="mt-[1.4rem]">
              <span className="row">
                <span>Бизнес,</span>
              </span>
              <span className="row">
                <span>
                  который <span className="hero-pill" aria-hidden="true" /> <span className="signal">находят</span>
                </span>
              </span>
              <span className="row">
                <span>и выбирают</span>
              </span>
            </h1>
            <div className="hero-sub">
              <p className="lead">
                Помогаем привлекать клиентов, продавать и развиваться в интернете — от карточки на Яндекс Картах до сайта, рекламы и маркетплейсов.
              </p>
            </div>
            <div className="hero-actions">
              <ButtonLink href="/#contacts" size="lg" arrow>
                Получить план продвижения
              </ButtonLink>
              <ButtonLink href="/services" variant="ghost" size="lg">
                Все услуги
              </ButtonLink>
            </div>
            <p className="hero-note">
              <span>
                <b>Бесплатно:</b> разберём вашу ситуацию и покажем, с каких каналов начать.
              </span>
            </p>
          </div>
          <Orbit />
        </div>
      </div>
      <Marquee />
    </section>
  );
}
