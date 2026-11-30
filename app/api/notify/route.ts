import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase =
  supabaseUrl && supabaseKey
    ? createClient(supabaseUrl, supabaseKey)
    : null;
type FormType = "instant-apply" | "contact" | "cibil";

type Submission = {
  formType: FormType;
  name: string;
  mobile: string;
  email?: string;
  loanType?: string;
  amount?: string;
  message?: string;
  pan?: string;
};

const labels: Record<FormType, string> = {
  "instant-apply": "Instant Loan Apply",
  contact: "Contact Enquiry",
  cibil: "Free CIBIL Request",
};

function safe(value?: string) {
  return String(value ?? "").trim();
}

function maskedPan(value?: string) {
  const pan = safe(value).toUpperCase();
  if (pan.length < 4) return pan;
  return `${pan.slice(0, 2)}******${pan.slice(-2)}`;
}

function validate(body: Submission) {
  if (!["instant-apply", "contact", "cibil"].includes(body.formType)) {
    return "Invalid form type.";
  }
  if (safe(body.name).length < 2) return "Please enter a valid name.";
  if (!/^[6-9]\d{9}$/.test(safe(body.mobile))) {
    return "Please enter a valid 10-digit Indian mobile number.";
  }
  if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safe(body.email))) {
    return "Please enter a valid email address.";
  }
  if (body.formType === "cibil" && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(safe(body.pan).toUpperCase())) {
    return "Please enter a valid PAN number.";
  }
  return null;
}

function textBody(body: Submission) {
  return [
    `New ${labels[body.formType]}`,
    `Name: ${safe(body.name)}`,
    `Mobile: ${safe(body.mobile)}`,
    body.email ? `Email: ${safe(body.email)}` : "",
    body.loanType ? `Loan Type: ${safe(body.loanType)}` : "",
    body.amount ? `Required Amount: ${safe(body.amount)}` : "",
    body.message ? `Message: ${safe(body.message)}` : "",
    body.pan ? `PAN: ${maskedPan(body.pan)}` : "",
  ].filter(Boolean).join("\n");
}

async function sendEmail(body: Submission) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFICATION_EMAIL;
  const from = process.env.NOTIFICATION_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return { configured: false, sent: false };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Website: ${labels[body.formType]} — ${safe(body.name)}`,
      text: textBody(body),
    }),
  });

  return { configured: true, sent: response.ok };
}

async function sendWhatsApp(body: Submission) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const to = process.env.WHATSAPP_NOTIFICATION_TO;
  const template = process.env.WHATSAPP_TEMPLATE_NAME;

  if (!token || !phoneNumberId || !to || !template) {
    return { configured: false, sent: false };
  }

  const response = await fetch(
    `https://graph.facebook.com/v23.0/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "template",
        template: {
          name: template,
          language: { code: "en" },
          components: [{
            type: "body",
            parameters: [
              { type: "text", text: labels[body.formType] },
              { type: "text", text: safe(body.name) },
              { type: "text", text: safe(body.mobile) },
            ],
          }],
        },
      }),
    }
  );

  return { configured: true, sent: response.ok };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Submission;
    const error = validate(body);
    if (error) return NextResponse.json({ ok: false, error }, { status: 400 });
// Save website enquiries except Free CIBIL requests
if (body.formType !== "cibil") {
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Database is not configured." },
      { status: 503 }
    );
  }

  const { error: dbError } = await supabase
    .from("loan_enquiries")
    .insert({
      full_name: safe(body.name),
      mobile_number: safe(body.mobile),
      loan_type: safe(body.loanType) || "General Enquiry",
      loan_amount: body.amount ? Number(body.amount) : null,
      message: safe(body.message),
      status: "New",
      source: body.formType === "instant-apply"
        ? "Website - Instant Loan Apply"
        : "Website - Contact Enquiry",
    });

  if (dbError) {
    console.error("Supabase enquiry error:", dbError);
    return NextResponse.json(
      { ok: false, error: "Unable to save enquiry." },
      { status: 500 }
    );
  }
}
    const [email, whatsapp] = await Promise.all([
      sendEmail(body),
      sendWhatsApp(body),
    ]);

    if (!email.configured && !whatsapp.configured) {
      return NextResponse.json(
        {
          ok: false,
          error: "Notification services are not configured yet.",
          code: "NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    if (!email.sent && !whatsapp.sent) {
      return NextResponse.json(
        { ok: false, error: "Notification delivery failed. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      emailSent: email.sent,
      whatsappSent: whatsapp.sent,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process the form right now." },
      { status: 500 }
    );
  }
}
