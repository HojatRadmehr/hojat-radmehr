
export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  const url = new URL(request.url);
  if (origin && new URL(origin).origin !== url.origin) return Response.json({ error: "origin_not_allowed" }, { status: 403 });
  if (!env.RESEND_API_KEY || !env.FROM_EMAIL || !env.TURNSTILE_SECRET_KEY) {
    return Response.json({ error: "contact_service_not_configured" }, { status: 503 });
  }
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "invalid_json" }, { status: 400 }); }
  const required = ["firstName", "lastName", "subject", "area", "message", "turnstileToken"];
  for (const k of required) if (typeof body[k] !== "string" || !body[k].trim()) return Response.json({ error: "missing_" + k }, { status: 400 });
  const clean = v => String(v || "").replace(/[<>]/g, "").slice(0, 4000);
  if (body.message.length > 4000 || body.subject.length > 180) return Response.json({ error: "message_too_long" }, { status: 400 });
  const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: body.turnstileToken, remoteip: request.headers.get("CF-Connecting-IP") || "" })
  });
  const verdict = await verify.json();
  if (!verdict.success) return Response.json({ error: "captcha_failed" }, { status: 403 });
  const text = [
    "New inquiry from HOJAT RADMEHR website",
    "Name: " + clean(body.firstName) + " " + clean(body.lastName),
    "Phone: " + clean(body.phone),
    "Area: " + clean(body.area),
    "Subject: " + clean(body.subject),
    "",
    clean(body.message)
  ].join("\n");
  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.FROM_EMAIL, to: ["host_net9@yahoo.com"], subject: "[HOJAT RADMEHR] " + clean(body.subject), text })
  });
  if (!sent.ok) return Response.json({ error: "email_provider_error" }, { status: 502 });
  return Response.json({ ok: true });
}
