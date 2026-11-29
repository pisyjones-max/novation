import { INTERESTS, type Lead } from "./types";

export type ParseResult =
  | { ok: true; lead: Lead; spam: boolean }
  | { ok: false; error: string };

export function parseLead(input: unknown): ParseResult {
  if (typeof input !== "object" || input === null) return { ok: false, error: "Некорректный запрос" };
  const o = input as Record<string, unknown>;

  const name = typeof o.name === "string" ? o.name.trim() : "";
  const phone = typeof o.phone === "string" ? o.phone.trim() : "";
  const digits = phone.replace(/\D/g, "");

  if (name.length < 1 || name.length > 100) return { ok: false, error: "Укажите имя" };
  if (digits.length < 10 || digits.length > 15 || phone.length > 30)
    return { ok: false, error: "Проверьте номер телефона" };

  if (o.consent !== true) return { ok: false, error: "Нужно согласие на обработку персональных данных" };

  const interests = Array.isArray(o.interests)
    ? o.interests.filter((v): v is string => typeof v === "string" && (INTERESTS as readonly string[]).includes(v))
    : [];
  const source = typeof o.source === "string" ? o.source.slice(0, 200) : "/";
  // honeypot: поле, которое человек не видит и не заполняет
  const spam = typeof o.company === "string" && o.company.trim() !== "";

  return { ok: true, spam, lead: { name, phone, interests, source } };
}
