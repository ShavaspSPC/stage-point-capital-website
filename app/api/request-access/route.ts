import { NextResponse } from "next/server";
import { createLeadRecord } from "@/app/lib/airtable";

// Shape of a submitted memorandum request. Kept in sync with the client form in
// app/components/RequestAccessFlow.tsx.
type RequestAccessPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  investorType: string;
  investmentRange: string;
  accreditedAcknowledged: boolean;
  noOfferAcknowledged: boolean;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(body: unknown): { ok: true; data: RequestAccessPayload } | { ok: false; error: string } {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "Invalid request body." };
  }
  const b = body as Record<string, unknown>;

  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const firstName = str(b.firstName);
  const lastName = str(b.lastName);
  const email = str(b.email);
  const investorType = str(b.investorType);
  const investmentRange = str(b.investmentRange);

  if (!firstName || !lastName) return { ok: false, error: "Please provide your first and last name." };
  if (!EMAIL_RE.test(email)) return { ok: false, error: "Please provide a valid email address." };
  if (!investorType) return { ok: false, error: "Please select an investor type." };
  if (!investmentRange) return { ok: false, error: "Please select an intended investment amount." };
  if (b.accreditedAcknowledged !== true) {
    return { ok: false, error: "Please confirm that you are an accredited investor." };
  }
  if (b.noOfferAcknowledged !== true) {
    return { ok: false, error: "Please acknowledge the information-only notice." };
  }

  return {
    ok: true,
    data: {
      firstName,
      lastName,
      email,
      phone: str(b.phone) || undefined,
      investorType,
      investmentRange,
      accreditedAcknowledged: true,
      noOfferAcknowledged: true,
    },
  };
}

// Single delivery seam. Persists the lead as a record in Airtable (the system of
// record). Before AIRTABLE_TOKEN is configured, createLeadRecord logs and accepts
// the lead rather than failing, so the form stays functional.
async function deliverLead(lead: RequestAccessPayload): Promise<void> {
  await createLeadRecord(lead);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed JSON." }, { status: 400 });
  }

  const result = validate(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 422 });
  }

  try {
    await deliverLead(result.data);
  } catch (err) {
    console.error("[request-access] delivery failed", err);
    return NextResponse.json(
      { error: "We could not submit your request. Please try again or contact us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
