import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="section pt-[9rem]">
      <div className="wrap">
        <p className="eyebrow">Ошибка 404</p>
        <h1 className="mt-5 max-w-[16ch]">Такой страницы нет</h1>
        <p className="lead mt-5">Возможно, ссылка устарела. Вернитесь на главную или посмотрите наши услуги.</p>
        <div className="hero-actions">
          <ButtonLink href="/" size="lg" arrow>
            На главную
          </ButtonLink>
          <ButtonLink href="/services" variant="ghost" size="lg">
            Услуги
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
