import { Icon, type IconName } from "@/components/ui/icon";
import { SectionHead } from "@/components/ui/section-head";

const steps = [
  ["Знакомство", "Обсуждаем задачи, продукт, аудиторию и текущие каналы."],
  ["Аудит и стратегия", "Анализируем рынок и конкурентов, предлагаем план и бюджет."],
  ["Подготовка", "Упаковываем бизнес: сайт, карточки, объявления, аналитика."],
  ["Запуск", "Запускаем каналы и следим за первыми обращениями."],
  ["Рост", "Оптимизируем, масштабируем то, что работает, и отчитываемся."],
] as const;
const stepIcons: IconName[] = ["talk", "audit", "prepare", "launch", "growth"];

export function Process() {
  return (
    <section className="section pt-0" id="process">
      <div className="wrap">
        <SectionHead
          eyebrow="Как работаем"
          title={
            <>
              Пять шагов от заявки
              <br />
              до первых клиентов
            </>
          }
        >
          Прозрачный процесс без сюрпризов: на каждом этапе вы знаете, что делаем и зачем.
        </SectionHead>
        <div className="process">
          <span className="process-progress" />
          {steps.map(([t, d], i) => (
            <div key={t} className="step">
              <span className="step-dot">{String(i + 1).padStart(2, "0")}</span>
              <h3>
                <Icon name={stepIcons[i]} className="step-ico" />
                {t}
              </h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
