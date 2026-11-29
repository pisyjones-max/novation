import { ContactsCta } from "@/components/home/contacts-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { ComboBand } from "@/components/services/combo-band";
import { MoreServices } from "@/components/services/more-services";
import { ServiceBlock } from "@/components/services/service-block";
import { ServicesHero } from "@/components/services/services-hero";
import { ServicesSubnav } from "@/components/services/services-subnav";
import { pageMetadata } from "@/lib/seo";
import { allDirections, mainServices, moreServices } from "@/lib/services";
import { absoluteUrl, site } from "@/config/site";

const description =
  "Услуги Novation: Яндекс Бизнес, Авито, сайты и интернет-магазины, Яндекс Директ и VK Ads, маркетплейсы, SEO и автоматизация — каналы привлечения клиентов в одной связке.";

export const metadata = pageMetadata({
  path: "/services",
  title: "Услуги: Яндекс Бизнес, Авито, сайты, реклама и маркетплейсы",
  description,
});

const summaries = new Map<string, string>([
  ...mainServices.map((s) => [s.id, s.lead] as const),
  ...moreServices.map((s) => [s.id, s.text] as const),
]);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Главная", item: absoluteUrl() },
        { "@type": "ListItem", position: 2, name: "Услуги", item: absoluteUrl("/services") },
      ],
    },
    {
      "@type": "ItemList",
      name: "Услуги Novation",
      itemListElement: allDirections.map((d, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          name: d.title,
          description: summaries.get(d.id),
          url: `${absoluteUrl("/services")}#${d.id}`,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: "RU",
        },
      })),
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <div>
        <ServicesSubnav />
        {mainServices.map((s, i) => (
          <ServiceBlock key={s.id} service={s} index={i} />
        ))}
      </div>
      <div className="pt-[clamp(2.5rem,5vw,4rem)]">
        <MoreServices />
        <ComboBand />
      </div>
      <ContactsCta />
      <JsonLd data={schema} />
    </>
  );
}
