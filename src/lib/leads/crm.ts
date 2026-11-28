import type { Lead, LeadChannel } from "./types";

/**
 * Универсальный вебхук: отправляет JSON {name, phone, interests, source, createdAt}.
 * Под конкретную CRM (Bitrix24, amoCRM) достаточно изменить тело запроса здесь.
 */
export const crmChannel: LeadChannel = {
  name: "crm",
  enabled: () => Boolean(process.env.CRM_WEBHOOK_URL),
  async send(lead: Lead) {
    const res = await fetch(process.env.CRM_WEBHOOK_URL as string, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CRM_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.CRM_WEBHOOK_TOKEN}` } : {}),
      },
      body: JSON.stringify({ ...lead, createdAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`CRM responded ${res.status}`);
  },
};
