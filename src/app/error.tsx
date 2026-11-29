"use client";

import { Button, ButtonLink } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="section pt-[9rem]">
      <div className="wrap">
        <p className="eyebrow">Ошибка</p>
        <h1 className="mt-5 max-w-[16ch]">Что-то пошло не так</h1>
        <p className="lead mt-5">Попробуйте обновить страницу или вернитесь на главную.</p>
        <div className="hero-actions">
          <Button size="lg" onClick={reset}>
            Попробовать снова
          </Button>
          <ButtonLink href="/" variant="ghost" size="lg">
            На главную
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
