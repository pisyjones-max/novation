import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Политика конфиденциальности",
  description: "Какие данные мы получаем через формы на сайте, зачем и как вы можете отозвать согласие.",
  noindex: true,
});

const val = (v: string) => (v.trim() ? v : "[укажите]");
const mail = site.operator.email.trim() || site.email;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h2 className="!text-[1.25rem] text-ink">{title}</h2>
      {children}
    </>
  );
}

export default function PrivacyPage() {
  const op = site.operator;
  return (
    <section className="section pt-[8rem]">
      <div className="wrap max-w-[820px]">
        <h1>Политика конфиденциальности</h1>
        <div className="mt-8 grid gap-5 text-ink-2">
          <p>
            Эта страница описывает, какие данные вы передаёте через формы на сайте {site.name} ({site.domain}) и как мы
            ими распоряжаемся.
          </p>

          <Section title="Оператор персональных данных">
            <ul className="grid gap-1">
              <li>Наименование / ФИО: {val(op.name)}</li>
              <li>ИНН: {val(op.inn)}</li>
              <li>Адрес: {val(op.address)}</li>
              <li>Электронная почта: {val(op.email)}</li>
              <li>Дата последнего обновления: {val(op.dateUpdated)}</li>
            </ul>
          </Section>

          <Section title="Какие данные собираем">
            <ul className="grid list-disc gap-1 pl-5">
              <li>имя;</li>
              <li>номер телефона;</li>
              <li>интересующее направление, которое вы выбрали в форме;</li>
              <li>технические данные: IP-адрес, тип браузера и устройства, страницы, которые вы открывали.</li>
            </ul>
          </Section>

          <Section title="Цели">
            <p>Связаться с вами по заявке, обсудить задачу и предложить подходящие каналы продвижения. Технические данные нужны для работы сайта, защиты форм от спама и подсчёта посещаемости.</p>
          </Section>

          <Section title="Основание обработки">
            <p>Ваше согласие. Вы даёте его, когда ставите отметку в форме перед отправкой заявки.</p>
          </Section>

          <Section title="Срок хранения">
            <p>Данные хранятся, пока это нужно для связи с вами по заявке, либо до отзыва согласия. Конкретный срок: [укажите].</p>
          </Section>

          <Section title="Передача третьим лицам">
            <p>
              Заявка передаётся через каналы приёма заявок: Telegram и CRM-система. Если на сайте подключена Яндекс.Метрика,
              данные о посещениях обрабатывает Яндекс. Мы не продаём ваши данные и не передаём их другим лицам, кроме перечисленных каналов.
            </p>
          </Section>

          <Section title="Права пользователя и отзыв согласия">
            <p>
              Вы можете запросить сведения о ваших данных, их уточнение или удаление и отозвать согласие. Напишите на{" "}
              <a className="underline underline-offset-2" href={`mailto:${mail}`}>{mail}</a>.
            </p>
          </Section>

          <Section title="Файлы cookie и счётчики">
            <p>
              Сайт может использовать cookie и счётчик Яндекс.Метрики для статистики посещений. Отключить cookie можно в
              настройках браузера; сайт при этом продолжит работать.
            </p>
          </Section>
        </div>
      </div>
    </section>
  );
}
