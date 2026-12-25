export async function onRequestPost(context) {
  const H = { 'Content-Type': 'application/json; charset=utf-8' };
  try {
    const b = await context.request.json();
    if (b && b.website) return new Response(JSON.stringify({ ok: true }), { status: 200, headers: H });
    const name = String((b && b.name) || '').trim().slice(0, 100);
    const email = String((b && b.email) || '').trim().slice(0, 140);
    const topic = String((b && b.topic) || 'Contact').trim().slice(0, 120);
    const msg = String((b && b.message) || '').trim().slice(0, 3000);
    if (!name || !email.includes('@') || !msg) {
      return new Response(JSON.stringify({ ok: false, error: 'invalid_fields' }), { status: 400, headers: H });
    }
    const key = context.env && context.env.RESEND_API_KEY;
    const to = (context.env && context.env.CONTACT_TO_EMAIL) || 'placeandera@gmail.com';
    const from = (context.env && context.env.CONTACT_FROM_EMAIL) || 'Place & Era <onboarding@resend.dev>';
    if (!key) return new Response(JSON.stringify({ ok: false, error: 'missing_resend_key' }), { status: 503, headers: H });
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: from, to: [to], reply_to: email,
        subject: '[Place & Era] ' + topic + ' - ' + name,
        text: 'Nom: ' + name + '\nEmail: ' + email + '\nSujet: ' + topic + '\n\n' + msg
      })
    });
    if (!r.ok) return new Response(JSON.stringify({ ok: false, error: 'resend_' + r.status }), { status: 502, headers: H });
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: H });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: 'bad_request' }), { status: 400, headers: H });
  }
}