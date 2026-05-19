import { NextResponse } from "next/server";
import { sendLeadToCrm } from "@/lib/crm";
import { sendLeadEmail } from "@/lib/email";
import { sendLeadTelegram } from "@/lib/telegram";
import { formatZodErrors, leadSchema, type LeadPayload } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "validation_error",
          fields: formatZodErrors(parsed.error),
        },
        { status: 400 },
      );
    }

    const { website, ...leadData } = parsed.data;

    if (website) {
      return NextResponse.json(
        {
          ok: false,
          error: "validation_error",
          fields: { website: "Spam detected" },
        },
        { status: 400 },
      );
    }

    const lead: LeadPayload = {
      ...leadData,
      createdAt: new Date().toISOString(),
    };

    await sendLeadEmail(lead);

    const optionalResults = await Promise.allSettled([
      sendLeadTelegram(lead),
      sendLeadToCrm(lead),
    ]);

    optionalResults.forEach((result) => {
      if (result.status === "rejected") {
        console.error(result.reason);
      }
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Lead API error", error);

    return NextResponse.json(
      {
        ok: false,
        error: "server_error",
      },
      { status: 500 },
    );
  }
}
