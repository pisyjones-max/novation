import type { ReactNode } from "react";
import { AdsVisual } from "./ads-visual";
import { AutomationVisual } from "./automation-visual";
import { AvitoVisual } from "./avito-visual";
import { MarketplacesVisual } from "./marketplaces-visual";
import { SeoVisual } from "./seo-visual";
import { ShopsVisual } from "./shops-visual";
import { SitesVisual } from "./sites-visual";
import { YandexBusinessVisual } from "./yandex-business-visual";
import "./visuals.css";

const visuals: Record<string, () => ReactNode> = {
  "yandex-business": YandexBusinessVisual,
  avito: AvitoVisual,
  sites: SitesVisual,
  shops: ShopsVisual,
  ads: AdsVisual,
  marketplaces: MarketplacesVisual,
  seo: SeoVisual,
  automation: AutomationVisual,
};

export function hasServiceVisual(id: string) {
  return id in visuals;
}

export function ServiceVisual({ id }: { id: string }) {
  const Visual = visuals[id];
  return Visual ? <Visual /> : null;
}
