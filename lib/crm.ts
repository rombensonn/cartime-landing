import type { LeadPayload } from "@/lib/validation";

export async function sendLeadToCrm(lead: LeadPayload) {
  const webhookUrl = process.env.CRM_WEBHOOK_URL;

  if (!webhookUrl) {
    return { skipped: true };
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });

  if (!response.ok) {
    throw new Error("CRM delivery failed");
  }

  return { skipped: false };
}
