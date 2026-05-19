import type { LeadPayload } from "@/lib/validation";

export async function sendLeadTelegram(lead: LeadPayload) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return { skipped: true };
  }

  const text = [
    "Новая заявка CarTime",
    `Имя: ${lead.name}`,
    `Телефон: ${lead.phone}`,
    `Авто: ${lead.car}`,
    `Услуга: ${lead.service}`,
    `Время: ${lead.preferredTime}`,
    `Комментарий: ${lead.comment || "не указан"}`,
  ].join("\n");

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      disable_web_page_preview: true,
    }),
  });

  if (!response.ok) {
    throw new Error("Telegram delivery failed");
  }

  return { skipped: false };
}
