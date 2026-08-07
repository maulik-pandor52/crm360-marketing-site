import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = contactSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields.", errors: result.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thanks. A CRM360 product specialist will contact you shortly."
  });
}
