import type { ReactNode } from "react";
import { AvitoVisual } from "./avito-visual";
import { ShopsVisual } from "./shops-visual";
import { SitesVisual } from "./sites-visual";
import { YandexBusinessVisual } from "./yandex-business-visual";
import "./visuals.css";

const visuals: Record<string, () => ReactNode> = {
  "yandex-business": YandexBusinessVisual,
  avito: AvitoVisual,
  sites: SitesVisual,
  shops: ShopsVisual,
};

export function hasServiceVisual(id: string) {
  return id in visuals;
}

export function ServiceVisual({ id }: { id: string }) {
  const Visual = visuals[id];
  return Visual ? <Visual /> : null;
}
