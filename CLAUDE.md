# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 명령어

- `npm run dev` — Turbopack 기반 개발 서버 (`http://localhost:3000`)
- `npm run build` — 프로덕션 빌드 (Next.js 16부터 lint는 자동 실행되지 않음)
- `npm run start` — 프로덕션 서버
- `npm run lint` / `npm run lint:fix` — ESLint 9 Flat config 검사 / 자동 수정
- `npx shadcn@latest add <name>` — shadcn/ui 컴포넌트 추가 (예: `tabs`, `select`)

Node.js **20.9 이상** 필요. 테스트 러너는 아직 설정되어 있지 않음.

## 아키텍처 핵심

### TailwindCSS v4 — CSS-first
- `tailwind.config.*` 파일은 **존재하지 않음**. 모든 디자인 토큰은 `src/app/globals.css`의 `@theme inline { ... }` 블록에 정의됨.
- PostCSS 플러그인은 `@tailwindcss/postcss` 한 개뿐 (v3의 `tailwindcss` + `autoprefixer` 조합 아님). `postcss.config.mjs` 참고.
- 색상 토큰은 `:root`(라이트) / `.dark`(다크) 두 곳의 CSS 변수로 정의하고, `@theme inline`이 이를 Tailwind 토큰(`--color-background` 등)으로 매핑.
- 새 토큰·색상·폰트를 도입하려면 `globals.css`만 수정. **변수를 추가하면 `:root`와 `.dark` 양쪽 모두에 값을 정의해야 함.**

### shadcn/ui v4 통합
- `components.json`의 `tailwind.config`는 빈 문자열 `""` — v4 호환 모드 신호. 절대 `tailwind.config.ts` 등을 지정하지 말 것.
- 테마링은 `cssVariables: true`로 CSS 변수 기반. baseColor `neutral`, style `new-york`, iconLibrary `lucide` 사용.
- 컴포넌트 추가 시 CLI가 `src/components/ui/`에 파일을 만들고 필요한 `radix-ui`/`@radix-ui/*` 패키지를 자동 설치.
- 애니메이션은 `tw-animate-css` (v3의 `tailwindcss-animate` 대체). `globals.css`에서 `@import` 됨.

### 다크 모드
- `next-themes`의 class 전략 (`attribute="class"`, `defaultTheme="system"`, `disableTransitionOnChange`).
- `<html lang="ko" suppressHydrationWarning>`이 **필수** — next-themes의 클라이언트 클래스 주입으로 인한 hydration 경고를 막기 위함.
- 토글 UI: `src/components/mode-toggle.tsx` (DropdownMenu, 라이트/다크/시스템 3옵션).
- Toaster(`sonner`)는 `ThemeProvider` 내부에 마운트되어야 함 (`src/app/layout.tsx` 참고).

### ESLint 9 Flat config
- `eslint.config.mjs`는 `eslint-config-next/core-web-vitals`와 `eslint-config-next/typescript`를 **직접 import해서 spread**. `@eslint/eslintrc`의 `FlatCompat`은 이 버전 조합에서 circular reference 오류를 발생시키므로 사용 금지.
- Next.js 16부터 `next build`가 lint를 자동 실행하지 않음. CI에서는 `npm run lint`를 명시적으로 호출해야 함.

### 폰트
- `pretendard` npm 패키지로 로컬 로드 (CDN 의존 없음). `globals.css` 최상단에서 `@import "pretendard/dist/web/variable/pretendardvariable.css";`.
- `--font-sans`로 통합 매핑. 한국어 fallback 체인(Apple SD Gothic Neo · Noto Sans KR · Malgun Gothic)이 자동 적용됨. `next/font` 사용하지 않음.

### 경로 별칭
- `@/*` → `./src/*` (`tsconfig.json` baseUrl `.`)
- shadcn aliases: `@/components/ui`, `@/lib/utils`, `@/components`, `@/lib`, `@/hooks` (`components.json` 참고)

### 페이지 구조
- 안내 페이지(`src/app/page.tsx`)는 서버 컴포넌트. 인터랙티브 데모(클릭 핸들러, Sonner 토스트 등)는 `src/components/demo-section.tsx`에 `"use client"`로 분리. 새 인터랙티브 블록은 같은 패턴으로 분리할 것.

## 한국어 컨벤션 (프로젝트 특이사항)
- `<html lang="ko">`, 메타데이터·UI 텍스트·주석·커밋 메시지는 모두 한국어 (전역 CLAUDE.md 규칙과 일치).
- 변수·함수·컴포넌트 이름은 영어 camelCase / PascalCase 유지.

## 무엇이 git 추적에서 제외되는가
`.gitignore`로 제외: `node_modules/`, `.next/`, `.claude/`(로컬 에이전트 설정), `next-env.d.ts`, `*.tsbuildinfo`, `.env*`. 이 외의 산출물·캐시를 새로 만들 때는 `.gitignore`를 함께 갱신할 것.
