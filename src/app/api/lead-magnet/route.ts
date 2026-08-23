import { NextResponse } from "next/server";
import { sendNotification } from "@/lib/notify";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const resourceSlug =
    typeof body?.resourceSlug === "string" ? body.resourceSlug : "";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "A valid email is required." },
      { status: 400 }
    );
  }

  await sendNotification("New free template request", [
    `Email: ${email}`,
    `Resource: ${resourceSlug || "(unknown)"}`,
  ]);

  return NextResponse.json({ success: true });
}
