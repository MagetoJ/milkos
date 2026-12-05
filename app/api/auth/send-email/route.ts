import { NextRequest, NextResponse } from "next/server";
import { sendEmail } from "@/app/lib/email";

export async function POST(req: NextRequest) {
  try {
    const { email, purpose, token } = await req.json();

    if (!email || !purpose || !token) {
      return NextResponse.json(
        { error: "email, purpose, and token are required" },
        { status: 400 }
      );
    }

    const baseUrl = process.env.APP_URL || req.nextUrl.origin;

    if (purpose === "activate") {
      const link = `${baseUrl}/activate-account?token=${encodeURIComponent(token)}`;
      await sendEmail({
        to: email,
        subject: "Activate your MilkOS account",
        text: `Activate your MilkOS account using this link: ${link}`,
        html: `<p>Welcome to MilkOS.</p><p><a href="${link}">Activate your account</a></p>`,
      });
    } else if (purpose === "reset-password") {
      const link = `${baseUrl}/reset-password?token=${encodeURIComponent(token)}`;
      await sendEmail({
        to: email,
        subject: "Reset your MilkOS password",
        text: `Reset your MilkOS password using this link: ${link}`,
        html: `<p>Use the link below to reset your password:</p><p><a href="${link}">Reset password</a></p>`,
      });
    } else {
      return NextResponse.json({ error: "Unsupported email purpose" }, { status: 400 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to send email";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
