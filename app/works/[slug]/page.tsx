import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { works, getWork } from "@/lib/works";
import { BlurFade } from "@/components/ui/blur-fade";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};
  return {
    title: `${work.title} — 정원희`,
    description: work.summary,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWork(slug);

  if (!work) notFound();

  return (
    <main className="bg-background text-foreground">
      <div className="mx-auto w-full max-w-4xl px-6 py-16 sm:px-10">

        {/* 뒤로가기 */}
        <BlurFade delay={0} duration={0.4} direction="up">
          <Link
            href="/#works"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            ← 모든 작업물 보기
          </Link>
        </BlurFade>

        {/* 큰 이미지 */}
        <BlurFade delay={0.1} duration={0.55} direction="up">
          <div className="relative mt-10 aspect-video w-full overflow-hidden rounded-2xl bg-muted">
            <Image
              src={work.image}
              alt={work.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>
        </BlurFade>

        {/* 태그 + 제목 */}
        <BlurFade delay={0.2} duration={0.5} direction="up">
          <div className="mt-10">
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
            <h1
              className="mt-4 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {work.title}
            </h1>
          </div>
        </BlurFade>

        {/* 구분선 */}
        <BlurFade delay={0.3} duration={0.4} direction="up">
          <div className="my-8 h-px bg-border" />
        </BlurFade>

        {/* 긴 설명 */}
        <BlurFade delay={0.35} duration={0.5} direction="up">
          <div className="space-y-4 whitespace-pre-line text-lg leading-8 text-muted-foreground">
            {work.description}
          </div>
        </BlurFade>

        {/* 외부 링크 */}
        {work.links.length > 0 && (
          <BlurFade delay={0.45} duration={0.45} direction="up">
            <div className="mt-12 flex flex-wrap gap-4">
              {work.links.map((link, i) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    i === 0
                      ? "inline-flex h-11 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:opacity-85 hover:shadow-lg hover:shadow-primary/20"
                      : "inline-flex h-11 items-center justify-center rounded-full border border-border px-7 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                  }
                >
                  {link.label}
                </a>
              ))}
            </div>
          </BlurFade>
        )}

      </div>
    </main>
  );
}
