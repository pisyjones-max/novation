import { crmChannel } from "./crm";
import { telegramChannel } from "./telegram";
import type { Lead, LeadChannel } from "./types";

const channels: LeadChannel[] = [telegramChannel, crmChannel];

export type DeliveryResult = "not_configured" | "delivered" | "failed";

/** Доставляет заявку во все включённые каналы. «delivered» — если дошла хотя бы в один. */
export async function deliverLead(lead: Lead): Promise<DeliveryResult> {
  const active = channels.filter((c) => c.enabled());
  if (active.length === 0) return "not_configured";

  const results = await Promise.allSettled(active.map((c) => c.send(lead)));
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[lead] channel ${active[i].name} failed:`, r.reason);
  });
  return results.some((r) => r.status === "fulfilled") ? "delivered" : "failed";
}
