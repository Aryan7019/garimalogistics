import { NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";

const querySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z.string().trim().min(7, "Please enter a valid contact number."),
  company: z.string().trim().optional().default(""),
  service: z.string().trim().min(1, "Please select a service."),
  details: z.string().trim().optional().default(""),
});

const SERVICE_LABELS: Record<string, string> = {
  transportation: "Transportation",
  "car-rental": "Car Rental",
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = querySchema.safeParse(body);
  if (!parsed.success) {
    const firstErr = parsed.error.issues[0]?.message ?? "Please check the form fields.";
    return NextResponse.json({ ok: false, error: firstErr }, { status: 400 });
  }

  const data = parsed.data;
  const serviceLabel = SERVICE_LABELS[data.service] ?? data.service;
  const subject = `New Query: ${serviceLabel} — ${data.name}`;

  const toEmails = (process.env.QUOTE_TO_EMAIL || "garimalogistics@gmail.com")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const fromEmail =
    process.env.QUOTE_FROM_EMAIL ||
    "Garima Logistics Website <garimalogistics@gmail.com>";

  const textBody = [
    "NEW QUERY — GARIMA LOGISTICS",
    "----------------------------",
    `Service: ${serviceLabel}`,
    `Name: ${data.name}`,
    `Contact Number: ${data.phone}`,
    `Company Name: ${data.company || "N/A"}`,
    `Details: ${data.details || "N/A"}`,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #0F1F18; max-width: 560px; margin: 0 auto; border: 1px solid #DCE8E1; border-radius: 12px; overflow: hidden;">
      <div style="background: #076D4B; color: #FFFFFF; padding: 18px 24px;">
        <h2 style="margin: 0; font-size: 18px;">New Query — Garima Logistics</h2>
        <p style="margin: 4px 0 0; font-size: 13px; opacity: 0.9;">${escapeHtml(serviceLabel)}</p>
      </div>
      <div style="padding: 22px 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #4B5E56; width: 145px;"><strong>Service</strong></td><td style="padding: 8px 0;"><strong>${escapeHtml(serviceLabel)}</strong></td></tr>
          <tr><td style="padding: 8px 0; color: #4B5E56;"><strong>Name</strong></td><td style="padding: 8px 0;">${escapeHtml(data.name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #4B5E56;"><strong>Contact Number</strong></td><td style="padding: 8px 0;">${escapeHtml(data.phone)}</td></tr>
          <tr><td style="padding: 8px 0; color: #4B5E56;"><strong>Company Name</strong></td><td style="padding: 8px 0;">${escapeHtml(data.company || "N/A")}</td></tr>
          <tr><td style="padding: 8px 0; color: #4B5E56; vertical-align: top;"><strong>Details</strong></td><td style="padding: 8px 0; white-space: pre-wrap;">${escapeHtml(data.details || "N/A")}</td></tr>
        </table>
      </div>
    </div>
  `;

  // Option A: Resend API (when RESEND_API_KEY is configured)
  if (process.env.RESEND_API_KEY) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: toEmails,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });
      if (!res.ok) {
        const errTxt = await res.text();
        console.error("Resend email error:", errTxt);
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email service rejected the message. Please try WhatsApp or email us directly.",
          },
          { status: 502 }
        );
      }
      return NextResponse.json({
        ok: true,
        message: "Your query has been sent to our team. We will get back to you shortly.",
      });
    } catch (err) {
      console.error("Resend fetch error:", err);
      return NextResponse.json(
        { ok: false, error: "Unable to reach email service right now." },
        { status: 502 }
      );
    }
  }

  // Option B: Nodemailer SMTP (when SMTP_USER and SMTP_PASS are configured)
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const port = Number(process.env.SMTP_PORT || 465);
      const secure = process.env.SMTP_SECURE
        ? process.env.SMTP_SECURE === "true"
        : port === 465;

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmails.join(", "),
        subject,
        text: textBody,
        html: htmlBody,
      });

      return NextResponse.json({
        ok: true,
        message: "Your query has been emailed to our team. We will contact you shortly.",
      });
    } catch (err) {
      console.error("SMTP error:", err);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Failed to deliver email via SMTP. Please verify SMTP credentials or use WhatsApp below.",
        },
        { status: 502 }
      );
    }
  }

  // Honest unconfigured state — never fake successful delivery
  return NextResponse.json(
    {
      ok: false,
      notConfigured: true,
      error:
        "Email server credentials are not configured yet on this deployment. You can send this query immediately via Email App or WhatsApp below.",
    },
    { status: 503 }
  );
}
