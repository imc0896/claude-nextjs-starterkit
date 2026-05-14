import {
  Code2,
  Palette,
  Rocket,
  Shapes,
  Sparkles,
  Terminal,
} from "lucide-react";

import { DemoSection } from "@/components/demo-section";
import { ModeToggle } from "@/components/mode-toggle";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const techStack = [
  {
    icon: Rocket,
    title: "Next.js 16",
    description: "App Router · Turbopack · React Server Components",
  },
  {
    icon: Code2,
    title: "TypeScript 5",
    description: "타입 안정성과 개발 생산성을 모두 잡는 정적 타이핑",
  },
  {
    icon: Palette,
    title: "TailwindCSS v4",
    description: "CSS-first 설정, @theme 디렉티브 기반 디자인 토큰",
  },
  {
    icon: Shapes,
    title: "shadcn/ui",
    description: "Radix UI 기반의 접근성 높은 컴포넌트 라이브러리",
  },
  {
    icon: Sparkles,
    title: "lucide-react",
    description: "일관된 디자인의 모던 아이콘 세트",
  },
  {
    icon: Terminal,
    title: "Pretendard",
    description: "한국어에 최적화된 가변 폰트",
  },
];

export default function Home() {
  return (
    <main className="min-h-svh bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
        <PageHeader />
        <TechStackGrid />
        <QuickStart />
        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">
            컴포넌트 데모
          </h2>
          <DemoSection />
        </section>
        <PageFooter />
      </div>
    </main>
  );
}

function PageHeader() {
  return (
    <header className="mb-12 flex items-start justify-between gap-4">
      <div>
        <p className="mb-2 text-sm font-medium text-muted-foreground">
          STARTER KIT
        </p>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Next.js 스타터킷
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          모던한 웹 애플리케이션 개발을 빠르게 시작할 수 있도록 준비된
          기술 스택입니다.
        </p>
      </div>
      <ModeToggle />
    </header>
  );
}

function TechStackGrid() {
  return (
    <section className="mb-12">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">기술 스택</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {techStack.map(({ icon: Icon, title, description }) => (
          <Card key={title}>
            <CardHeader>
              <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-md bg-secondary">
                <Icon className="h-5 w-5" />
              </div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}

function QuickStart() {
  return (
    <section className="mb-12">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">빠른 시작</h2>
      <Card>
        <CardContent className="pt-6">
          <pre className="overflow-x-auto rounded-md bg-secondary p-4 text-sm">
            <code>{`# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# shadcn/ui 컴포넌트 추가
npx shadcn@latest add <component-name>`}</code>
          </pre>
        </CardContent>
      </Card>
    </section>
  );
}

function PageFooter() {
  return (
    <footer className="mt-16 border-t pt-6 text-sm text-muted-foreground">
      <p>이 페이지는 src/app/page.tsx에서 편집할 수 있습니다.</p>
    </footer>
  );
}
