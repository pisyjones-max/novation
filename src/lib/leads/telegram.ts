import type { Lead, LeadChannel } from "./types";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const telegramChannel: LeadChannel = {
  name: "telegram",
  enabled: () => Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID),
  async send(lead: Lead) {
    const text = [
      "<b>Новая заявка · Novation</b>",
      `Имя: ${esc(lead.name)}`,
      `Телефон: ${esc(lead.phone)}`,
      `Интересует: ${esc(lead.interests.join(", ") || "—")}`,
      `Страница: ${esc(lead.source)}`,
    ].join("\n");

    const res = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Telegram responded ${res.status}`);
  },
};
