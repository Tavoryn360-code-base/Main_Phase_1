
// Validates enquiries, blocks bots, and sends emails through Resend.

export async function POST(req) {
  let d;

  try {
    d = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Honeypot. Silently accept submissions from bots.
  if (d.website) {
    return Response.json({ ok: true });
  }

  const s = (v) => String(v ?? "").slice(0, 2000);

  if (
    !s(d.name).trim() ||
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s(d.email)) ||
    !s(d.biz).trim() ||
    !d.pv
  ) {
    return Response.json({ ok: false }, { status: 422 });
  }

const body = [
  `Name: ${s(d.name).trim() || "Not provided"}`,
  `Email: ${s(d.email).trim()}`,
  `Business Name: ${s(d.biz).trim()}`,
  `Business Type: ${s(d.type).trim() || "Not provided"}`,
  `Number of Locations: ${s(d.loc).trim() || "Not provided"}`,
  `Phone Number: ${s(d.phone).trim() || "Not provided"}`,
  `Area of Interest: ${s(d.interest).trim() || "Not provided"}`,
  `Message: ${s(d.msg).trim() || "No additional message provided"}`
].join("\n");


  const {
    RESEND_API_KEY: key,
    ENQUIRY_TO_EMAIL: to,
    ENQUIRY_FROM_EMAIL: from,
  } = process.env;

  // Never report success when email configuration is missing.
  if (!key || !to || !from) {
    console.error("Enquiry email configuration missing", {
      hasApiKey: Boolean(key),
      hasRecipient: Boolean(to),
      hasSender: Boolean(from),
    });

    return Response.json(
      { ok: false },
      { status: 503 }
    );
  }

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: s(d.email),
        subject: `Tavoryn enquiry: ${s(d.interest)}`,
        text: body,
      }),
    });

    if (!r.ok) {
      const responseText = await r.text();

      console.error(
        "Resend API failure",
        JSON.stringify({
          status: r.status,
          statusText: r.statusText,
          response: responseText,
        })
      );

      return Response.json(
        { ok: false },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Resend request failed", {
      message: error instanceof Error ? error.message : "Unknown error",
    });

    return Response.json(
      { ok: false },
      { status: 502 }
    );
  }
}
