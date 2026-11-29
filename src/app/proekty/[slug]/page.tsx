import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseShot } from "@/components/cases/case-card";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink, btnClass } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cases, getCase } from "@/content/cases";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  return pageMetadata({ path: `/proekty/${c.slug}`, title: `${c.title} — ${c.type}`, description: c.summary });
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: absoluteUrl() },
      { "@type": "ListItem", position: 2, name: "Проекты", item: absoluteUrl("/proekty") },
      { "@type": "ListItem", position: 3, name: c.title, item: absoluteUrl(`/proekty/${c.slug}`) },
    ],
  };

  return (
    <>
      <section className="case-hero">
        <div className="wrap">
          <nav className="case-crumbs" aria-label="Хлебные крошки">
            <Link href="/proekty">Проекты</Link> / {c.title}
          </nav>
          <h1>{c.title}</h1>
          <p className="lead">{c.summary}</p>
          <ul className="case-tags">
            {c.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap case-detail">
        <CaseShot c={c} priority sizes="(max-width: 1099px) 100vw, 700px" />
        <div className="case-done">
          <h2>Что сделано</h2>
          <ul>
            {c.done.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <div className="case-actions">
            {c.url ? (
              <a href={c.url} target="_blank" rel="noopener" className={btnClass("solid", "lg")}>
                Открыть сайт ↗
              </a>
            ) : (
              <span className="case-note">Демо по запросу</span>
            )}
            <ButtonLink href="/#contacts" variant="ghost" size="lg" arrow>
              Обсудить похожий проект
            </ButtonLink>
          </div>
        </div>
      </section>
      <JsonLd data={schema} />
    </>
  );
}
