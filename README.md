# Next.js 스타터킷

웹 개발을 빠르게 시작할 수 있도록 준비된 한국어 친화 스타터킷입니다.

## 기술 스택

| 항목 | 버전 / 비고 |
|---|---|
| [Next.js](https://nextjs.org/) | 16.x (App Router, Turbopack 기본) |
| [React](https://react.dev/) | 19.x |
| [TypeScript](https://www.typescriptlang.org/) | 5.x |
| [TailwindCSS](https://tailwindcss.com/) | v4 (CSS-first, `tailwind.config` 파일 없음) |
| [shadcn/ui](https://ui.shadcn.com/) | style: `new-york`, baseColor: `neutral` |
| [lucide-react](https://lucide.dev/) | 모던 아이콘 세트 |
| [next-themes](https://github.com/pacocoursey/next-themes) | 다크 모드 (DropdownMenu 토글) |
| [Pretendard](https://github.com/orioncactus/pretendard) | 한국어 가변 폰트 |
| [Sonner](https://sonner.emilkowal.ski/) | 토스트 알림 |

## 시작하기

### 요구사항
- Node.js **20.9 이상**

### 개발 서버 실행
```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속.

### 사용 가능한 스크립트
```bash
npm run dev        # 개발 서버 (Turbopack)
npm run build      # 프로덕션 빌드
npm run start      # 프로덕션 서버
npm run lint       # ESLint 검사
npm run lint:fix   # ESLint 자동 수정
```

## 디렉토리 구조

```
.
├── src/
│   ├── app/
│   │   ├── globals.css        # Tailwind v4 + shadcn 토큰 + Pretendard
│   │   ├── layout.tsx         # RootLayout (lang="ko", ThemeProvider)
│   │   └── page.tsx           # 스타터킷 안내 페이지
│   ├── components/
│   │   ├── demo-section.tsx   # 컴포넌트 데모 (클라이언트)
│   │   ├── mode-toggle.tsx    # 다크/라이트/시스템 토글
│   │   ├── theme-provider.tsx # next-themes 래퍼
│   │   └── ui/                # shadcn/ui 컴포넌트
│   └── lib/
│       └── utils.ts           # cn() 헬퍼
├── components.json            # shadcn 설정
├── eslint.config.mjs          # ESLint Flat config
├── next.config.ts
├── postcss.config.mjs         # @tailwindcss/postcss
├── tsconfig.json
└── package.json
```

## shadcn/ui 컴포넌트 추가

사전 설치된 컴포넌트: `button`, `card`, `input`, `label`, `dialog`,
`dropdown-menu`, `sonner`.

새 컴포넌트를 추가하려면:

```bash
npx shadcn@latest add <component-name>
# 예: npx shadcn@latest add tabs
```

## 다크 모드

`next-themes`의 클래스 전략을 사용합니다. 토글은 우측 상단의
드롭다운 메뉴(Sun/Moon 아이콘)에서 라이트 · 다크 · 시스템 중 선택할
수 있습니다.

## 폰트

`pretendard` npm 패키지를 사용하여 CDN 의존 없이 로컬에서 가변
폰트를 로드합니다. `globals.css` 상단에서 import되며 `--font-sans`
CSS 변수로 매핑되어 있습니다.

## 라이선스

MIT
