/**
 * Единый источник контактов и SEO-данных.
 * Телефон, e-mail и ссылки на мессенджеры — заглушки из прототипа: замените до запуска.
 */
export const site = {
  name: "Novation",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://novation.example").replace(/\/$/, ""),
  title: "Novation — digital-агентство: клиенты, продажи и рост бизнеса в интернете",
  description:
    "Novation помогает бизнесу привлекать клиентов, продавать и развиваться в интернете: Яндекс Бизнес, Авито, сайты и интернет-магазины, Яндекс Директ, VK Ads, маркетплейсы, SEO и автоматизация.",
  phone: { display: "+7 (000) 000-00-00", href: "tel:+70000000000", e164: "+70000000000" },
  email: "hello@novation.example",
  messengers: [
    { label: "Telegram", href: "https://t.me/novation_example" },
    { label: "WhatsApp", href: "https://wa.me/70000000000" },
    { label: "VK", href: "https://vk.com/novation_example" },
  ],
  nav: [
    { label: "Главная", href: "/" },
    { label: "Услуги", href: "/services" },
    { label: "Как работаем", href: "/#process" },
    { label: "Контакты", href: "/#contacts" },
  ],
} as const;

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;
