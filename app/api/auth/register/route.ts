import { randomUUID } from "crypto";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { hashPassword } from "@/lib/password";

const MIN_PASSWORD_LENGTH = 6;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawUsername =
      typeof body?.username === "string" ? body.username : "";
    const rawPassword =
      typeof body?.password === "string" ? body.password : "";

    const username = rawUsername.trim().toLowerCase();
    const password = rawPassword.trim();

    if (!username || !password) {
      return NextResponse.json(
        { error: "用户名和密码不能为空" },
        { status: 400 }
      );
    }

    if (username.length < 3 || username.length > 50) {
      return NextResponse.json(
        { error: "用户名长度需在 3-50 个字符之间" },
        { status: 400 }
      );
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      return NextResponse.json(
        { error: `密码长度至少 ${MIN_PASSWORD_LENGTH} 位` },
        { status: 400 }
      );
    }

    const existing = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.username, username))
      .limit(1);
    if (existing.length > 0) {
      return NextResponse.json({ error: "用户名已存在" }, { status: 409 });
    }

    await db.insert(users).values({
      id: randomUUID(),
      username,
      passwordHash: hashPassword(password),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "注册失败，请稍后重试" },
      { status: 500 }
    );
  }
}
