// Netlify Function: accepts booking form JSON and sends it to Telegram.
// Token and chat ID are kept in Netlify Environment Variables (never in the site code).

const BOT_TOKEN = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
const CHAT_ID = (process.env.TELEGRAM_CHAT_ID || '').trim();

function json(statusCode, payload) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    },
    body: JSON.stringify(payload)
  };
}

function formatDate(dateStr) {
  const parts = String(dateStr || '').split('-');
  if (parts.length === 3) return `${parts[2]}.${parts[1]}.${parts[0]}`;
  return String(dateStr || '');
}

function buildMessage(data) {
  return (
    '💅 Новая заявка — Beauty Salon 32\n\n' +
    `👤 Имя: ${String(data.name || '').trim()}\n` +
    `📞 Телефон: ${String(data.phone || '').trim()}\n` +
    `💇 Услуга: ${String(data.service || '').trim()}\n` +
    `📅 Дата: ${formatDate(data.date)}\n` +
    `🕒 Время: ${String(data.time || '').trim()}\n` +
    `💬 Комментарий: ${String(data.comment || '').trim() || '—'}`
  );
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return json(405, { ok: false, error: 'method_not_allowed' });
  }

  let data;
  try {
    data = JSON.parse(event.body || '{}');
  } catch (e) {
    return json(400, { ok: false, error: 'invalid_json' });
  }

  const required = ['name', 'phone', 'service', 'date', 'time'];
  const missing = required.filter((k) => !String(data[k] || '').trim());
  if (missing.length) {
    return json(400, { ok: false, error: 'missing_fields', fields: missing });
  }

  if (!BOT_TOKEN || !CHAT_ID) {
    return json(500, { ok: false, error: 'telegram_not_configured' });
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: buildMessage(data)
      })
    });
    const tg = await res.json();
    if (!tg.ok) {
      return json(502, { ok: false, error: 'telegram_error', detail: tg });
    }
    return json(200, { ok: true });
  } catch (e) {
    return json(500, { ok: false, error: 'server_error', detail: String(e) });
  }
};
