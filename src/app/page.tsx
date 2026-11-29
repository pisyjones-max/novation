import { Advantages } from "@/components/home/advantages";
import { AdsSection } from "@/components/home/ads-section";
import { ContactsCta } from "@/components/home/contacts-cta";
import { GrowthBento } from "@/components/home/growth-bento";
import { Hero } from "@/components/home/hero";
import { ProjectsSection } from "@/components/home/projects-section";
import { Process } from "@/components/home/process";
import { AvitoSection, SitesSection } from "@/components/home/split-sections";
import { YandexStage } from "@/components/home/yandex-stage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata = pageMetadata({ path: "/", absoluteTitle: site.title, description: site.description });

export default function HomePage() {
  return (
    <>
      <Hero />
      <YandexStage />
      <AvitoSection />
      <SitesSection />
      <AdsSection />
      <GrowthBento />
      <Advantages />
      <Process />
      <ProjectsSection />
      <ContactsCta />
    </>
  );
}
