import Image from "next/image";
import { HeroLightSpot } from "@/components/hero/HeroLightSpot";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { WorkCard } from "@/components/works/WorkCard";
import { works } from "@/lib/works";
import { ContactForm } from "@/components/contact/ContactForm";

const D = 0.1; // delay 증분 상수

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden">

        {/* 메쉬 그라디언트 배경 이미지 */}
        <Image
          src="/hero-mesh-bg.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          aria-hidden="true"
        />

        <HeroLightSpot />

        {/* 텍스트 가독성을 위한 옅은 크림 오버레이 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-background/40"
        />

        {/* 하단 페이드아웃 */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent"
        />

        {/* 좌측 페이드 */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-background/60 to-transparent"
        />

        {/* 콘텐츠 */}
        <div className="relative mx-auto w-full max-w-5xl px-6 py-28 sm:px-10">
          <div className="flex flex-col items-center gap-12 md:flex-row md:items-end md:justify-between">

            {/* 왼쪽: 텍스트 */}
            <div className="max-w-xl">

              {/* 직함 레이블 */}
              <BlurFade delay={D * 0} duration={0.5} direction="up">
                <p className="mb-5 text-sm font-medium uppercase tracking-[0.22em] text-muted-foreground">
                  Graphic Designer
                </p>
              </BlurFade>

              {/* 이름 */}
              <BlurFade delay={D * 1} duration={0.55} direction="up">
                <h1
                  className="text-[clamp(3.5rem,8vw,6.5rem)] font-bold leading-[1.05] tracking-tight text-foreground"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  정원희
                </h1>
              </BlurFade>

              {/* 테라코타 강조 선 */}
              <BlurFade delay={D * 2} duration={0.45} direction="up">
                <div className="mt-5 h-1 w-20 rounded-full bg-primary" />
              </BlurFade>

              {/* 한 줄 소개 */}
              <BlurFade delay={D * 3} duration={0.45} direction="up">
                <p className="mt-8 text-xl leading-8 text-muted-foreground">
                  감도 높은 살림과 건강식에 관심이 많은
                  <br className="hidden sm:block" /> 그래픽 디자이너입니다.
                </p>
              </BlurFade>

              {/* CTA 버튼 */}
              <BlurFade delay={D * 4} duration={0.45} direction="up">
                <a
                  href="https://www.instagram.com/oni.jung"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:opacity-85 hover:shadow-lg hover:shadow-primary/20"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  oni.jung
                </a>
              </BlurFade>
            </div>

            {/* 오른쪽: 아바타 */}
            <BlurFade delay={D * 3} duration={0.6} direction="up" className="shrink-0 select-none">
              <Image
                src="/avatar-chibi-transparent.png"
                alt="정원희 아바타"
                width={280}
                height={383}
                priority
                className="h-auto w-[240px] drop-shadow-xl sm:w-[280px]"
              />
            </BlurFade>

          </div>
        </div>

        {/* 스크롤 힌트 */}
        <BlurFade delay={D * 6} duration={0.4} direction="up" className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 text-xs text-muted-foreground/60">
            <span className="tracking-widest">scroll</span>
            <span
              aria-hidden
              className="block h-8 w-px bg-gradient-to-b from-muted-foreground/40 to-transparent"
            />
          </div>
        </BlurFade>
      </section>

      {/* ── About ────────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-5xl px-6 py-24 sm:px-10">

        {/* 구분선 */}
        <BlurFade delay={0} duration={0.5} inView inViewMargin="-80px" direction="up">
          <div className="mb-16 h-px w-full bg-border" />
        </BlurFade>

        <div className="grid gap-6 md:grid-cols-[1fr_1.5fr]">

          {/* 왼쪽: 레이블 + 서브 헤딩 */}
          <BlurFade delay={D * 1} duration={0.5} inView inViewMargin="-60px" direction="up">
            <MagicCard className="h-full rounded-2xl" gradientFrom="#c27050" gradientTo="#e8c4a8">
              <div className="p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                  About
                </p>
                <h2
                  className="mt-4 text-3xl font-semibold leading-snug tracking-tight text-foreground"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  감도와 사용성,<br />
                  두 가지를 함께 고민합니다
                </h2>
              </div>
            </MagicCard>
          </BlurFade>

          {/* 오른쪽: 본문 + 경력 */}
          <BlurFade delay={D * 2} duration={0.5} inView inViewMargin="-60px" direction="up">
            <MagicCard className="h-full rounded-2xl" gradientFrom="#9b59b6" gradientTo="#c27050">
              <div className="space-y-8 p-8 text-[1.0625rem] leading-8 text-muted-foreground">
                <p>
                  감도 높은 살림과 건강식에 관심이 많은 그래픽 디자이너입니다.
                  아름다운 것이 일상에 자연스럽게 스며드는 순간을 중요하게 생각합니다.
                </p>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    Experience
                  </p>
                  <p className="text-base font-semibold text-foreground">
                    삼성전자
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    UX 디자이너
                  </p>
                </div>
              </div>
            </MagicCard>
          </BlurFade>

        </div>
      </section>

      {/* ── Works ────────────────────────────────────────── */}
      <section id="works" className="mx-auto w-full max-w-5xl px-6 py-24 sm:px-10">

        {/* 구분선 */}
        <BlurFade delay={0} duration={0.5} inView inViewMargin="-80px" direction="up">
          <div className="mb-16 h-px w-full bg-border" />
        </BlurFade>

        {/* 헤더 */}
        <BlurFade delay={D * 1} duration={0.45} inView inViewMargin="-60px" direction="up">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Works
          </p>
          <h2
            className="mt-4 text-3xl font-semibold leading-snug tracking-tight text-foreground"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            작업물
          </h2>
        </BlurFade>

        {/* 카드 그리드 */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work, i) => (
            <BlurFade
              key={work.slug}
              delay={D * (2 + i)}
              duration={0.5}
              inView
              inViewMargin="-40px"
              direction="up"
              className="h-full"
            >
              <WorkCard work={work} />
            </BlurFade>
          ))}
        </div>

      </section>

      {/* ── Contact ──────────────────────────────────────── */}
      <section id="contact" className="mx-auto w-full max-w-5xl px-6 py-24 sm:px-10">

        {/* 구분선 */}
        <BlurFade delay={0} duration={0.5} inView inViewMargin="-80px" direction="up">
          <div className="mb-16 h-px w-full bg-border" />
        </BlurFade>

        <div className="grid gap-16 md:grid-cols-[1fr_1.6fr]">

          {/* 왼쪽: 헤더 + 안내 문구 */}
          <BlurFade delay={D * 1} duration={0.5} inView inViewMargin="-60px" direction="up">
            <div className="md:sticky md:top-24">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                Contact
              </p>
              <h2
                className="mt-4 text-4xl font-bold leading-tight tracking-tight text-foreground"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                함께<br />일하기
              </h2>
              <p className="mt-6 text-base leading-7 text-muted-foreground">
                프로젝트 문의·강의 협업,<br />편하게 보내주세요.
              </p>

              {/* 인스타그램 바로가기 */}
              <a
                href="https://www.instagram.com/oni.jung"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:opacity-75"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                @oni.jung
              </a>
            </div>
          </BlurFade>

          {/* 오른쪽: 폼 */}
          <BlurFade delay={D * 2} duration={0.55} inView inViewMargin="-60px" direction="up">
            <ContactForm />
          </BlurFade>

        </div>

        {/* 푸터 크레딧 */}
        <BlurFade delay={0} duration={0.4} inView inViewMargin="-20px" direction="up">
          <p className="mt-24 text-center text-xs text-muted-foreground/50">
            © 2026 정원희. Designed &amp; Built with care.
          </p>
        </BlurFade>

      </section>
    </main>
  );
}
