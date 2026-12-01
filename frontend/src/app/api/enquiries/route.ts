import { NextRequest, NextResponse } from "next/server";
import { enquiryPayloadSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function formatZodErrors(
  issues: { path: PropertyKey[]; message: string }[]
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of issues) {
    const key = String(issue.path[0] ?? "form");
    if (!errors[key]) {
      errors[key] = issue.message;
    }
  }
  return errors;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`enquiry:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        message: `Too many enquiry attempts. Please wait ${rate.retryAfterSeconds} seconds and try again.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid JSON payload received." },
      { status: 400 }
    );
  }

  const parsed = enquiryPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Please review the highlighted fields and try again.",
        fieldErrors: formatZodErrors(parsed.error.issues),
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

  const referenceId = `NBH-${Date.now().toString(36).toUpperCase()}`;

  // Optional external FastAPI backend forwarding (when configured)
  const backendUrl = process.env.BACKEND_API_URL?.trim();
  if (backendUrl) {
    try {
      const upstreamRes = await fetch(
        `${backendUrl.replace(/\/$/, "")}/api/enquiries`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(process.env.BACKEND_API_KEY
              ? { Authorization: `Bearer ${process.env.BACKEND_API_KEY}` }
              : {}),
          },
          body: JSON.stringify({ ...data, referenceId }),
        }
      );

      if (!upstreamRes.ok) {
        return NextResponse.json(
          {
            message:
              "We could not record your enquiry with the backend service right now. Please try again shortly.",
          },
          { status: 502 }
        );
      }
    } catch {
      return NextResponse.json(
        {
          message:
            "Unable to connect to the enquiry service right now. Please try again shortly.",
        },
        { status: 502 }
      );
    }
  }

  // Optional Resend email notification (when configured)
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const recipientEmail = process.env.ENQUIRY_NOTIFICATION_EMAIL?.trim();
  const senderEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() || "onboarding@resend.dev";

  if (resendKey && recipientEmail) {
    const summaryLines =
      data.mode === "bulk"
        ? [
            `Reference: ${referenceId}`,
            `Type: Bulk Product Enquiry`,
            `Customer: ${data.customerName}`,
            `Mobile: ${data.mobileNumber}`,
            `Business: ${data.businessName || "-"}`,
            `Email: ${data.email || "-"}`,
            `Category: ${data.category}`,
            `Selected Product: ${data.selectedProductName || "-"}`,
            `Quantity: ${data.quantity}`,
            `City: ${data.deliveryCity || "-"}`,
            `Material: ${data.preferredMaterial || "-"}`,
            `Customisation: ${data.customisationRequirements || "-"}`,
            `Requirements: ${data.requirementDescription}`,
          ]
        : [
            `Reference: ${referenceId}`,
            `Type: Custom Manufacturing Enquiry`,
            `Customer: ${data.customerName}`,
            `Mobile: ${data.mobileNumber}`,
            `Business: ${data.businessName || "-"}`,
            `Email: ${data.email || "-"}`,
            `Bag Type: ${data.bagType}`,
            `Intended Usage: ${data.intendedUsage}`,
            `Approximate Quantity: ${data.approximateQuantity}`,
            `Material: ${data.preferredMaterial || "-"}`,
            `Colours: ${data.colourPreferences || "-"}`,
            `Dimensions: ${data.dimensions || "-"}`,
            `Branding: ${data.brandingRequirements || "-"}`,
            `Requirements: ${data.requirementDescription}`,
          ];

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
          subject: `[NK Bag House] New ${data.mode === "bulk" ? "Bulk" : "Custom"} Enquiry (${referenceId})`,
          text: summaryLines.join("\n"),
        }),
      });
    } catch (err) {
      console.error("Enquiry email notification failed:", err);
    }
  } else {
    console.info("[NK Bag House Enquiry Accepted]", {
      referenceId,
      mode: data.mode,
      timestamp: new Date().toISOString(),
    });
  }

  return NextResponse.json(
    {
      referenceId,
      message:
        "Thank you for contacting NK Bag House. Your enquiry has been received. Our team will get in touch with you.",
    },
    { status: 201 }
  );
}
