import Image from "next/image";
import { cn } from "@/lib/cn";

/** Оригинальная SVG-иллюстрация услуги из public/illustrations. */
export function ServiceArt({ id, size = 64, className }: { id: string; size?: number; className?: string }) {
  return (
    <Image
      src={`/illustrations/service-${id}.svg`}
      alt=""
      width={size}
      height={size}
      unoptimized
      className={cn("svc-art", className)}
    />
  );
}
