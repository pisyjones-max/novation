export const INTERESTS = ["Яндекс Бизнес", "Авито", "Сайт", "Магазин", "Реклама", "Другое"] as const;

export type Lead = {
  name: string;
  phone: string;
  interests: string[];
  source: string;
};

export interface LeadChannel {
  name: string;
  /** Канал активен, только если заданы его переменные окружения. */
  enabled(): boolean;
  send(lead: Lead): Promise<void>;
}
