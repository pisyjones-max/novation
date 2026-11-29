import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Политика конфиденциальности",
  description: "Какие данные мы получаем через формы на сайте и зачем.",
  noindex: true,
});

// TODO: перед запуском заменить на юридически выверенную редакцию (152-ФЗ).
export default function PrivacyPage() {
  return (
    <section className="section pt-[8rem]">
      <div className="wrap max-w-[820px]">
        <h1>Политика конфиденциальности</h1>
        <div className="mt-8 grid gap-5 text-ink-2">
          <p>Эта страница описывает, какие данные вы передаёте через формы на сайте {site.name} и как мы их используем.</p>
          <h2 className="!text-[1.25rem] text-ink">Какие данные мы получаем</h2>
          <p>Имя, номер телефона и выбранные направления, которые вы указываете в форме заявки.</p>
          <h2 className="!text-[1.25rem] text-ink">Зачем</h2>
          <p>Только чтобы связаться с вами по заявке и предложить подходящие каналы продвижения.</p>
          <h2 className="!text-[1.25rem] text-ink">Вопросы и отзыв согласия</h2>
          <p>
            Напишите на <a className="underline underline-offset-2" href={`mailto:${site.email}`}>{site.email}</a> — мы удалим ваши данные по запросу.
          </p>
        </div>
      </div>
    </section>
  );
}
