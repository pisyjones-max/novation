import { ButtonLink } from "@/components/ui/button";
import { AvitoStage, MapCard } from "@/components/ui/scenes";
import { ServiceArt } from "@/components/ui/service-art";
import { ServiceVisual, hasServiceVisual } from "@/components/visuals";
import { cn } from "@/lib/cn";
import type { MainService, Visual } from "@/lib/services";
import Link from "next/link";

const visualClass: Record<Visual, string> = {
  map: "v-yandex",
  avito: "v-avito",
  wire: "v-signal",
  shop: "v-shop",
  ads: "v-ads",
};

function VisualScene({ kind }: { kind: Visual }) {
  switch (kind) {
    case "map":
      return <MapCard className="w-full max-w-[420px]" />;
    case "avito":
      return <AvitoStage className="w-full max-w-[420px]" />;
    case "wire":
      return (
        <>
          <div className="wire" aria-hidden="true">
            <div className="wire-bar">
              <i />
              <i />
              <i />
            </div>
            <div className="wire-body">
              <div className="w-h" />
              <div className="w-p" />
              <div className="w-p s" />
              <div className="w-row">
                <div />
                <div />
                <div />
              </div>
              <div className="w-cta" />
            </div>
          </div>
          <div className="w-stack" aria-hidden="true">
            <span>Лендинг</span>
            <span>Корпсайт</span>
            <span>Аналитика</span>
          </div>
        </>
      );
    case "shop":
      return (
        <div className="shop-grid" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="shop-item">
              <div className="im" />
              <div className="ln" />
              <div className="bt" />
            </div>
          ))}
        </div>
      );
    case "ads":
      return (
        <div className="ads-orbit" aria-hidden="true">
          <div className="ring" />
          <div className="ring i" />
          <div className="core">Заявки</div>
          <div className="node n1">
            <i className="bg-yandex" />
            Яндекс Директ
          </div>
          <div className="node n2">
            <i className="bg-signal" />
            VK Ads
          </div>
          <div className="node n3">
            <i className="bg-lime" />
            Ретаргетинг
          </div>
        </div>
      );
  }
}

export function ServiceBlock({ service, index }: { service: MainService; index: number }) {
  const rich = hasServiceVisual(service.id);
  return (
    <section className={cn("svc", index % 2 === 1 && "alt")} id={service.id}>
      <div className="wrap">
        <article className="svc-card reveal">
          <div className="svc-body">
            <div className="svc-meta">
              {!rich && <ServiceArt id={service.id} size={56} />}
              <span className={cn("svc-n", rich && "mr-auto")}>{String(index + 1).padStart(2, "0")} / 08</span>
              {service.priority && <span className="svc-prio">Приоритет</span>}
            </div>
            <h2>{service.title}</h2>
            <p className="lead">{service.lead}</p>

            <div className="svc-cols">
              <div>
                <h4>Что входит</h4>
                <ul>
                  {service.includes.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Результат</h4>
                <ul>
                  {service.results.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="svc-benefit">
              <p>{service.benefit[0]}</p>
              <p>{service.benefit[1]}</p>
            </div>

            <div className="svc-actions">
              <ButtonLink href="/#contacts" arrow>
                Обсудить проект
              </ButtonLink>
              <Link href="/#process" className="link-arrow">
                Как работаем →
              </Link>
            </div>
          </div>
          <div className={cn("svc-visual", rich ? `vz-bg vz-${service.id}` : visualClass[service.visual])}>
            {rich ? <ServiceVisual id={service.id} /> : <VisualScene kind={service.visual} />}
          </div>
        </article>
      </div>
    </section>
  );
}
