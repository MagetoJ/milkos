import { NextRequest, NextResponse } from "next/server";
import { sendEmail } from "@/app/lib/email";

interface SendActivationPayload {
  email?: string;
  cooperativeName?: string;
  activationUrl?: string;
  token?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as SendActivationPayload;
    const email = body.email?.trim();
    const cooperativeName = body.cooperativeName?.trim() || "your cooperative";

    if (!email) {
      return NextResponse.json(
        { error: "email is required" },
        { status: 400 }
      );
    }

    const baseUrl = process.env.APP_URL || req.nextUrl.origin;
    const activationLink =
      body.activationUrl ||
      (body.token
        ? `${baseUrl}/activate-account?token=${encodeURIComponent(body.token)}`
        : `${baseUrl}/activate-account`);

    await sendEmail({
      to: email,
      subject: `Activate your MilkOS cooperative account (${cooperativeName})`,
      text: `You have been invited to activate ${cooperativeName} on MilkOS. Open this link to continue: ${activationLink}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
          <h2>Activate your MilkOS Cooperative Account</h2>
          <p>You have been invited to set up and activate <strong>${cooperativeName}</strong> on MilkOS.</p>
          <p>
            <a href="${activationLink}" style="display: inline-block; padding: 10px 18px; background-color: #16a34a; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: 600;">
              Activate Account
            </a>
          </p>
          <p style="font-size: 13px; color: #4b5563;">
            If the button does not work, copy and paste this link into your browser:<br />
            <a href="${activationLink}">${activationLink}</a>
          </p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true, email });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to send activation email";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
