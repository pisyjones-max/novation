import { CaseCard } from "@/components/cases/case-card";
import { ContactsCta } from "@/components/home/contacts-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cases } from "@/content/cases";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/config/site";

const description =
  "Проекты Novation: интернет-магазин строительных материалов, сайты производителя и творческой студии, инструмент автоматизации для продавца на Ozon.";

export const metadata = pageMetadata({ path: "/proekty", title: "Проекты: сайты, магазины, автоматизация", description });

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Главная", item: absoluteUrl() },
        { "@type": "ListItem", position: 2, name: "Проекты", item: absoluteUrl("/proekty") },
      ],
    },
    {
      "@type": "ItemList",
      name: "Проекты Novation",
      itemListElement: cases.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.title,
        url: absoluteUrl(`/proekty/${c.slug}`),
      })),
    },
  ],
};

export default function ProjectsPage() {
  return (
    <>
      <section className="case-hero">
        <div className="wrap">
          <Eyebrow>Проекты</Eyebrow>
          <h1>Что мы уже сделали</h1>
          <p className="lead">
            Интернет-магазин, сайты и инструмент автоматизации. Откройте проект, чтобы посмотреть, что в него входит.
          </p>
        </div>
      </section>
      <section className="section pt-0">
        <div className="wrap">
          <div className="case-grid">
            {cases.map((c, i) => (
              <CaseCard key={c.slug} c={c} index={i % 2} />
            ))}
          </div>
        </div>
      </section>
      <ContactsCta />
      <JsonLd data={schema} />
    </>
  );
}
