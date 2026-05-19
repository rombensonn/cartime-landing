import nodemailer from "nodemailer";
import type { LeadPayload } from "@/lib/validation";

function getBoolean(value?: string) {
  return value === "true" || value === "1";
}

function renderLeadText(lead: LeadPayload) {
  return [
    "Новая заявка с сайта CarTime",
    "",
    `Имя: ${lead.name}`,
    `Телефон: ${lead.phone}`,
    `Автомобиль: ${lead.car}`,
    `Услуга: ${lead.service}`,
    `Удобное время: ${lead.preferredTime}`,
    `Комментарий: ${lead.comment || "не указан"}`,
    `Источник: ${lead.source}`,
    `Создано: ${lead.createdAt}`,
  ].join("\n");
}

export async function sendLeadEmail(lead: LeadPayload) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const to = process.env.LEADS_EMAIL_TO;
  const from = process.env.LEADS_EMAIL_FROM || user;

  if (!host || !user || !pass || !to || !from) {
    if (process.env.REQUIRE_EMAIL_DELIVERY === "true") {
      throw new Error("Email delivery is not configured");
    }

    console.info("Email delivery is not configured. Lead payload:", lead);
    return { skipped: true };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: getBoolean(process.env.SMTP_SECURE),
    auth: { user, pass },
  });

  await transporter.sendMail({
    from,
    to,
    subject: `Заявка CarTime: ${lead.service}`,
    text: renderLeadText(lead),
    replyTo: from,
  });

  return { skipped: false };
}
