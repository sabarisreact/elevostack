import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/validations/contact";
import { syncLeadToCrm } from "@/lib/crm";
import { ELEVOSTACK_BRAND } from "@/data/elevostack";

// Simple in-memory rate limit per IP instance (pair with edge/Redis rate limiting in multi-region production)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiry attempts from this network. Please wait a few minutes or reach out via WhatsApp.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Validation failed.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Reject suspected automated spam bots (honeypot filled or instant submission < 1.2s)
  if (data.website && data.website.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Spam protection triggered." },
      { status: 400 }
    );
  }

  if (
    typeof data.formStartedAt === "number" &&
    data.formStartedAt > 0 &&
    Date.now() - data.formStartedAt < 1200
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: "Submission rejected by anti-spam timing check. Please try again.",
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    // Never return a fake success response when email delivery is not configured
    return NextResponse.json(
      {
        ok: false,
        error: `Email delivery is not configured on this server (missing RESEND_API_KEY). Please email ${ELEVOSTACK_BRAND.email} directly.`,
      },
      { status: 503 }
    );
  }

  const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
  const toEmail = process.env.CONTACT_TO_EMAIL || ELEVOSTACK_BRAND.email;

  const resend = new Resend(resendApiKey);

  try {
    const emailResult = await resend.emails.send({
      from: `${ELEVOSTACK_BRAND.name} Enquiries <${fromEmail}>`,
      to: [toEmail],
      replyTo: data.businessEmail,
      subject: `[Project Enquiry] ${data.serviceRequired} — ${data.companyName}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6;">
          <h2>New Software Project Enquiry</h2>
          <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
            <tr><td style="padding: 6px 0; font-weight: bold;">Full Name:</td><td>${escapeHtml(data.fullName)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Business Email:</td><td>${escapeHtml(data.businessEmail)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Company:</td><td>${escapeHtml(data.companyName)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Phone:</td><td>${escapeHtml(data.phoneNumber || "Not provided")}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Service Required:</td><td>${escapeHtml(data.serviceRequired)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Estimated Budget:</td><td>${escapeHtml(data.projectBudget)}</td></tr>
          </table>
          <h3>Project Description</h3>
          <p style="white-space: pre-wrap; background: #f8fafc; padding: 12px; border-radius: 8px;">${escapeHtml(data.projectDescription)}</p>
        </div>
      `,
    });

    if (emailResult.error) {
      return NextResponse.json(
        {
          ok: false,
          error: `Email delivery provider error: ${emailResult.error.message}`,
        },
        { status: 502 }
      );
    }

    const crmStatus = await syncLeadToCrm({
      fullName: data.fullName,
      businessEmail: data.businessEmail,
      companyName: data.companyName,
      phoneNumber: data.phoneNumber,
      serviceRequired: data.serviceRequired,
      projectBudget: data.projectBudget,
      projectDescription: data.projectDescription,
    });

    return NextResponse.json({
      ok: true,
      message:
        "Your enquiry has been sent to our engineering team. We will respond within one business day.",
      emailId: emailResult.data?.id,
      crmSynced: crmStatus.delivered,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? `Failed to deliver enquiry: ${err.message}`
            : "Unexpected error while sending enquiry.",
      },
      { status: 500 }
    );
  }
}
