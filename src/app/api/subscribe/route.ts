import { NextResponse } from "next/server";
import { sendNotification } from "@/lib/notify";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "A valid email is required." },
      { status: 400 }
    );
  }

  await sendNotification("New newsletter subscriber", [
    `Name: ${name || "(not provided)"}`,
    `Email: ${email}`,
  ]);

  return NextResponse.json({ success: true });
}
