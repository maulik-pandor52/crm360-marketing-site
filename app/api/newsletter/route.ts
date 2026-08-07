import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = newsletterSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid email address.", errors: result.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "You are subscribed to CRM360 updates."
  });
}
