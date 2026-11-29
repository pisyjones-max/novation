import { Icon, type IconName } from "@/components/ui/icon";
import { SectionHead } from "@/components/ui/section-head";

const items = [
  ["Комплексно", "Сайт, карты, Авито, реклама и маркетплейсы — в одной связке, а не разрозненными подрядчиками."],
  ["От цели", "Сначала разбираемся в экономике вашего бизнеса, потом выбираем каналы и бюджет."],
  ["Прозрачно", "Понятные отчёты и доступы к рекламным кабинетам — вы всегда видите, что происходит."],
  ["На связи", "Персональный менеджер и быстрые ответы в удобном мессенджере."],
] as const;
const advIcons: IconName[] = ["combo", "goal", "report", "support"];

export function Advantages() {
  return (
    <section className="section pt-0">
      <div className="wrap">
        <SectionHead
          eyebrow="Почему Novation"
          title={
            <>
              Работаем на результат
              <br />
              бизнеса, а не на отчёт
            </>
          }
        />
        <div className="adv">
          {items.map(([t, d], i) => (
            <div key={t} className={`adv-item reveal${i ? ` d${i}` : ""}`}>
              <div className="adv-top">
                <div className="n">{String(i + 1).padStart(2, "0")}</div>
                <Icon name={advIcons[i]} className="adv-ico" />
              </div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
