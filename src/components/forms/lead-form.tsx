"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { INTERESTS } from "@/lib/leads/types";
import { site } from "@/config/site";

type Status = "idle" | "sending" | "ok" | "unavailable" | "error";

export function LeadForm() {
  const uid = useId();
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(e.currentTarget);
    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          phone: fd.get("phone"),
          interests: fd.getAll("interests"),
          company: fd.get("company"), // honeypot
          source: pathname,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; message?: string };

      if (res.ok && data.ok) return setStatus("ok");
      if (data.code === "not_configured") return setStatus("unavailable");
      setMessage(data.message ?? "Не удалось отправить заявку. Попробуйте ещё раз или свяжитесь с нами напрямую.");
      setStatus("error");
    } catch {
      setMessage("Нет соединения. Проверьте интернет и попробуйте ещё раз.");
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="form reveal d2 in" role="status">
        <div className="form-ok">
          <div className="ok-ico">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0f0f14" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
          <h3>Заявка отправлена</h3>
          <p className="muted mt-2">Свяжемся с вами в течение рабочего дня.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="form reveal d2">
      <form onSubmit={onSubmit}>
        <h3>Обсудить проект</h3>
        <p className="form-sub">Ответим в течение рабочего дня</p>

        <div className="field">
          <input id={`${uid}-name`} name="name" type="text" placeholder=" " required maxLength={100} autoComplete="name" />
          <label htmlFor={`${uid}-name`}>Имя</label>
        </div>
        <div className="field">
          <input id={`${uid}-phone`} name="phone" type="tel" placeholder=" " required minLength={10} maxLength={30} inputMode="tel" autoComplete="tel" />
          <label htmlFor={`${uid}-phone`}>Телефон</label>
        </div>

        {/* honeypot: скрыто от людей и скринридеров */}
        <div className="hp" aria-hidden="true">
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="form-label" id={`${uid}-int`}>Что интересует</div>
        <div className="pick" role="group" aria-labelledby={`${uid}-int`}>
          {INTERESTS.map((label, i) => (
            <span key={label} className="contents">
              <input type="checkbox" id={`${uid}-p${i}`} name="interests" value={label} defaultChecked={i === 0} />
              <label htmlFor={`${uid}-p${i}`}>{label}</label>
            </span>
          ))}
        </div>

        <Button type="submit" size="lg" arrow disabled={status === "sending"}>
          {status === "sending" ? "Отправляем…" : "Отправить заявку"}
        </Button>

        <div aria-live="polite">
          {status === "unavailable" && (
            <p className="form-alert">
              Приём заявок через сайт пока не подключён. Позвоните <a href={site.phone.href}>{site.phone.display}</a> или напишите на{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          )}
          {status === "error" && (
            <p className="form-alert" data-kind="error">
              {message}
            </p>
          )}
        </div>

        <p className="form-legal">
          Нажимая кнопку, вы соглашаетесь с <Link href="/privacy">обработкой персональных данных</Link>.
        </p>
      </form>
    </div>
  );
}
