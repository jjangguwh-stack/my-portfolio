<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Operational Commands

- 패키지 매니저: **bun 전용** — npm/yarn/pnpm 사용 금지
- 개발 서버: `bun run dev`
- 빌드: `bun run build`
- 린트: `bun run lint`
- shadcn 컴포넌트 추가: `bunx --bun shadcn add <component>`
- Magic UI 컴포넌트 추가: `bunx magicui-cli add <component>`
- 패키지 설치: `bun add <package>` / dev: `bun add -d <package>`

# Golden Rules

**Immutable**
- `.env.local`을 절대 커밋하지 않는다
- API 키·시크릿을 코드에 하드코딩하지 않는다
- 환경 변수는 반드시 `.env.local`에만 저장한다

**Do**
- 스타일은 Tailwind 유틸리티 클래스 우선, 커스텀 CSS 최소화
- 폼·다이얼로그는 shadcn/ui 컴포넌트 사용
- 진입·마운트 애니메이션은 Magic UI 사용
- 마우스 인터랙션·스크롤 기반 고급 애니메이션은 GSAP 사용
- Server Component를 기본으로, 클라이언트 상태가 필요할 때만 `"use client"` 추가
- 답변·주석은 한국어로 작성

**Don't**
- Tailwind로 해결 가능한 스타일에 별도 CSS 라이브러리 도입 금지
- 사용하지 않는 shadcn/Magic UI 컴포넌트 사전 설치 금지
- `tailwind.config.js` 생성 금지 — Tailwind v4는 CSS-first 설정 방식

# Project Context

개인 포트폴리오 사이트. 개발자의 프로젝트·기술·경험을 시각적으로 소개한다.

Tech Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui (radix-nova) · Magic UI · GSAP · Bun

# Standards & References

**Tailwind v4:** `tailwind.config.js` 없음. 테마 커스터마이징은 `app/globals.css`의 `@theme inline` 블록에서 CSS 변수로 수행.

**shadcn/ui:** style `radix-nova`, `@import "shadcn/tailwind.css"` 방식. 컴포넌트 경로는 `@/components/ui`.

**컴포넌트 네이밍:** PascalCase 파일명. `components/ui/`는 shadcn/Magic UI 전용, 커스텀 컴포넌트는 `components/` 하위 도메인 폴더로 구성.

**Git:** `feat / fix / chore / refactor / style` 접두사 사용 (예: `feat: hero 섹션 추가`).

**Maintenance Policy:** 규칙과 실제 코드 사이에 괴리가 발생하면 이 파일 업데이트를 제안하라.
