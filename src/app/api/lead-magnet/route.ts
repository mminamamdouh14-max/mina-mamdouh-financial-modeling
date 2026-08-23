import { NextResponse } from "next/server";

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

  // Swap this for a real email provider / file delivery flow.
  console.log("Lead magnet request:", { email, resourceSlug });

  return NextResponse.json({ success: true });
}
