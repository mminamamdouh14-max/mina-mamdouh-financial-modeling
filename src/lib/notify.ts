const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

export async function sendNotification(subject: string, lines: string[]) {
  const text = `*${subject}*\n${lines.join("\n")}`;

  if (!BOT_TOKEN || !CHAT_ID) {
    console.log("Telegram not configured — logging instead:", { subject, lines });
    return;
  }

  const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text,
      parse_mode: "Markdown",
    }),
  });

  if (!res.ok) {
    console.error("Telegram notification failed:", await res.text());
  } else {
    console.log("Telegram notification sent");
  }
}
