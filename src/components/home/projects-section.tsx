import { CaseCard } from "@/components/cases/case-card";
import { ButtonLink } from "@/components/ui/button";
import { SectionHead } from "@/components/ui/section-head";
import { cases } from "@/content/cases";

export function ProjectsSection() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <SectionHead eyebrow="Проекты" title="Что мы уже сделали">
          Магазин, сайты и автоматизация — реальные проекты.
        </SectionHead>
        <div className="case-grid is-compact">
          {cases.map((c, i) => (
            <CaseCard key={c.slug} c={c} index={i} compact />
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink href="/proekty" variant="ghost" arrow>
            Все проекты
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
