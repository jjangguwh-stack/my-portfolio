import Link from "next/link";
import Image from "next/image";
import { MagicCard } from "@/components/ui/magic-card";
import type { Work } from "@/lib/works";

interface WorkCardProps {
  work: Work;
}

export function WorkCard({ work }: WorkCardProps) {
  return (
    <Link href={`/works/${work.slug}`} className="group block h-full rounded-2xl">
      <MagicCard className="h-full rounded-2xl" gradientFrom="#c27050" gradientTo="#9b59b6">
        <div className="flex h-full flex-col">
          {/* 썸네일 */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[calc(1rem-1px)] bg-muted">
            <Image
              src={work.thumbnail}
              alt={work.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>

          {/* 본문 */}
          <div className="flex flex-1 flex-col gap-3 p-6">
            {/* 태그 */}
            <div className="flex flex-wrap gap-2">
              {work.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* 제목 */}
            <h3
              className="text-xl font-semibold leading-snug text-foreground"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {work.title}
            </h3>

            {/* 한 줄 설명 */}
            <p className="text-sm leading-6 text-muted-foreground">{work.summary}</p>

            {/* 화살표 */}
            <span className="mt-auto pt-2 text-sm font-medium text-primary transition-all duration-200 group-hover:translate-x-1">
              자세히 보기 →
            </span>
          </div>
        </div>
      </MagicCard>
    </Link>
  );
}
