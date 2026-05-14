"use client";

import { Bell } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/**
 * 스타터킷 컴포넌트 데모 섹션 — Button, Input, Dialog, Sonner 미리보기
 */
export function DemoSection() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <ButtonDemo />
      <FormDemo />
      <DialogDemo />
      <ToastDemo />
    </div>
  );
}

function ButtonDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Button</CardTitle>
        <CardDescription>shadcn/ui의 다양한 버튼 변형</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <Button>기본</Button>
        <Button variant="secondary">보조</Button>
        <Button variant="outline">외곽선</Button>
        <Button variant="ghost">고스트</Button>
        <Button variant="destructive">삭제</Button>
      </CardContent>
    </Card>
  );
}

function FormDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Input · Label</CardTitle>
        <CardDescription>폼 입력 컴포넌트 예시</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="email">이메일</Label>
          <Input id="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="name">이름</Label>
          <Input id="name" placeholder="홍길동" />
        </div>
      </CardContent>
    </Card>
  );
}

function DialogDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Dialog</CardTitle>
        <CardDescription>접근성을 갖춘 모달 다이얼로그</CardDescription>
      </CardHeader>
      <CardContent>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">다이얼로그 열기</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>스타터킷에 오신 것을 환영합니다</DialogTitle>
              <DialogDescription>
                이 다이얼로그는 Radix UI를 기반으로 한 shadcn/ui Dialog
                컴포넌트입니다.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button type="button">확인</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}

function ToastDemo() {
  const handleClick = () => {
    toast.success("토스트가 정상적으로 표시되었습니다", {
      description: "Sonner 라이브러리로 구현된 알림 컴포넌트입니다.",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sonner Toast</CardTitle>
        <CardDescription>가벼운 알림 메시지</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={handleClick} variant="outline">
          <Bell className="mr-2 h-4 w-4" />
          토스트 띄우기
        </Button>
      </CardContent>
    </Card>
  );
}
