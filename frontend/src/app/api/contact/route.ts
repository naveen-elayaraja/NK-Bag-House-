import { NextRequest, NextResponse } from "next/server";
import { contactPayloadSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`contact:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        message: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds and try again.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = contactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        message: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.website && data.website.length > 0) {
    return NextResponse.json(
      { message: "Submission could not be processed." },
      { status: 400 }
    );
  }

  const referenceId = `MSG-${Date.now().toString(36).toUpperCase()}`;

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const recipientEmail = process.env.ENQUIRY_NOTIFICATION_EMAIL?.trim();
  const senderEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() || "onboarding@resend.dev";

  if (resendKey && recipientEmail) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: senderEmail,
          to: [recipientEmail],
          subject: `[NK Bag House Contact] ${data.subject} (${referenceId})`,
          text: [
            `Reference: ${referenceId}`,
            `Name: ${data.name}`,
            `Mobile: ${data.mobileNumber}`,
            `Email: ${data.email || "-"}`,
            `Subject: ${data.subject}`,
            `Message: ${data.message}`,
          ].join("\n"),
        }),
      });
    } catch (err) {
      console.error("Contact email notification failed:", err);
    }
  } else {
    console.info("[NK Bag House Contact Message]", {
      referenceId,
      subject: data.subject,
      timestamp: new Date().toISOString(),
    });
  }

  return NextResponse.json(
    {
      referenceId,
      message:
        "Thank you for contacting NK Bag House. Your message has been received.",
    },
    { status: 201 }
  );
}
