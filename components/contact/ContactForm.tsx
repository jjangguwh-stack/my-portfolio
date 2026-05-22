"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

type FormState = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setErrorMsg("");
    const form = e.currentTarget;
    const name    = (form.elements.namedItem("name")    as HTMLInputElement).value;
    const email   = (form.elements.namedItem("email")   as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const json = await res.json();
      if (json.success) {
        setState("sent");
        form.reset();
      } else {
        setErrorMsg(json.message ?? "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.");
        setState("error");
      }
    } catch (err) {
      console.error("[ContactForm]", err);
      setErrorMsg("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
      setState("error");
    }
  }

  if (state === "sent") return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <span className="text-4xl">&#x2709;&#xFE0F;</span>
      <p className="text-xl font-semibold text-foreground">메시지가 전달됐습니다!</p>
      <p className="text-muted-foreground">빠른 시일 내에 답장 드릴게요.</p>
      <Button variant="outline" className="mt-4 rounded-full" onClick={() => setState("idle")}>다시 보내기</Button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <input type="checkbox" name="botcheck" className="hidden" aria-hidden="true" />
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium text-foreground">이름</Label>
          <Input id="name" name="name" type="text" required placeholder="홍길동"
            className="rounded-xl border-border bg-background/60 backdrop-blur-sm placeholder:text-muted-foreground/50 focus-visible:ring-primary" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-foreground">이메일</Label>
          <Input id="email" name="email" type="email" required placeholder="hello@example.com"
            className="rounded-xl border-border bg-background/60 backdrop-blur-sm placeholder:text-muted-foreground/50 focus-visible:ring-primary" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message" className="text-sm font-medium text-foreground">메시지</Label>
        <Textarea id="message" name="message" required rows={6}
          placeholder="프로젝트 내용, 일정, 예산 등 편하게 적어주세요 :)"
          className="resize-none rounded-xl border-border bg-background/60 backdrop-blur-sm placeholder:text-muted-foreground/50 focus-visible:ring-primary" />
      </div>
      {state === "error" && (
        <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{errorMsg}</p>
      )}
      <Button type="submit" disabled={state === "sending"}
        className="w-full rounded-full bg-primary py-6 text-base font-semibold text-primary-foreground transition-all duration-200 hover:opacity-85 hover:shadow-lg hover:shadow-primary/20 disabled:opacity-60 sm:w-auto sm:px-10">
        {state === "sending" ? "전송 중..." : "보내기 ->"}
      </Button>
    </form>
  );
}
