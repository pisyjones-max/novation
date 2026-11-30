/**
 * Единый источник контактов и SEO-данных: все телефоны, ссылки и домен меняются только здесь.
 * Записи с placeholder: true — заглушки, на сайте и в Schema.org не показываются, пока не заменены.
 */
const url = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ads.msk.ru").replace(/\/$/, "");

export const site = {
  name: "Novation",
  domain: "ads.msk.ru",
  url,
  title: "Novation — digital-агентство: клиенты, продажи и рост бизнеса в интернете",
  description:
    "Novation помогает бизнесу привлекать клиентов, продавать и развиваться в интернете: Яндекс Бизнес, Авито, сайты и интернет-магазины, Яндекс Директ, VK Ads, маркетплейсы, SEO и автоматизация.",
  phone: { display: "+7 (915) 468-39-25", href: "tel:+79154683925", e164: "+79154683925" },
  email: "sysoeveg@yandex.ru",
  operator: { name: "", inn: "", address: "", email: "", dateUpdated: "" } as {
    name: string;
    inn: string;
    address: string;
    email: string;
    dateUpdated: string;
  },
  telegram: { label: "Telegram", href: "https://t.me/TODO_telegram_username", placeholder: true },
  whatsapp: { label: "WhatsApp", href: "https://wa.me/70000000000", placeholder: true },
  nav: [
    { label: "Главная", href: "/" },
    { label: "Услуги", href: "/services" },
    { label: "Проекты", href: "/proekty" },
    { label: "Как работаем", href: "/#process" },
    { label: "Контакты", href: "/#contacts" },
  ],
} as const;

/** Мессенджеры, у которых уже указан настоящий адрес. */
export const messengers = [site.telegram, site.whatsapp].filter((m) => !m.placeholder);

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;