import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { cn } from "@/lib/cn";
import type { CaseItem } from "@/content/cases";
import "./cases.css";

export function caseImage(c: CaseItem): string | null {
  const names = [c.image, ...["png", "webp", "jpg"].map((ext) => `${c.slug}.${ext}`)].filter(Boolean) as string[];
  const found = names.find((n) => existsSync(path.join(process.cwd(), "public", "cases", n)));
  return found ? `/cases/${found}` : null;
}

export function CaseShot({ c, priority, sizes }: { c: CaseItem; priority?: boolean; sizes: string }) {
  const src = caseImage(c);
  return (
    <div className="case-shot">
      {src ? (
        <Image src={src} alt={`Скриншот проекта «${c.title}»`} fill sizes={sizes} priority={priority} />
      ) : (
        <div className="case-mock" role="img" aria-label={`Макет проекта «${c.title}»`}>
          <div className="case-mock-bar">
            <i />
            <i />
            <i />
          </div>
          <div className="case-mock-body">
            <b>{c.title}</b>
          </div>
        </div>
      )}
    </div>
  );
}

export function CaseCard({ c, index = 0, compact }: { c: CaseItem; index?: number; compact?: boolean }) {
  return (
    <article className={cn("case-card reveal", index > 0 && `d${Math.min(index, 4)}`)}>
      <Link href={`/proekty/${c.slug}`} className="case-link" aria-label={`${c.title} — подробнее о проекте`}>
        <CaseShot c={c} sizes="(max-width: 719px) 100vw, (max-width: 1099px) 50vw, 600px" />
      </Link>
      <div className="case-info">
        <span className="case-type">{c.type}</span>
        <h3>
          <Link href={`/proekty/${c.slug}`}>{c.title}</Link>
        </h3>
        {!compact && <p>{c.summary}</p>}
        <ul className="case-tags">
          {c.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
