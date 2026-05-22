import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, message: "필수 항목을 모두 입력해 주세요." }, { status: 400 });
    }

    const body = new URLSearchParams({
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
      name,
      email,
      message,
      subject: "포트폴리오 문의",
      replyto: email,
    });

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });

    const json = await res.json();
    return NextResponse.json(json, { status: res.ok ? 200 : 400 });
  } catch (err) {
    console.error("[contact route]", err);
    return NextResponse.json({ success: false, message: "서버 오류가 발생했습니다." }, { status: 500 });
  }
}
