function parseJsonBody(body) {
  if (!body) return {};
  if (typeof body === "object") return body;
  return {};
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const { name, email, message, turnstileToken } = parseJsonBody(body);

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return Response.json(
      { error: "Missing required fields: name, email, message" },
      { status: 400 }
    );
  }

  if (!turnstileToken) {
    return Response.json({ error: "Missing Turnstile token" }, { status: 400 });
  }

  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secretKey) {
    console.error("TURNSTILE_SECRET_KEY is not configured");
    return Response.json({ error: "Server configuration error" }, { status: 500 });
  }

  try {
    const verifyRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: secretKey,
          response: turnstileToken,
        }),
      }
    );

    const verifyData = await verifyRes.json();

    if (!verifyData.success) {
      return Response.json(
        {
          error: "Turnstile verification failed",
          codes: verifyData["error-codes"],
        },
        { status: 403 }
      );
    }

    return Response.json({ success: true, verified: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  return new Response(null, {
    status: 405,
    headers: { Allow: "POST" },
  });
}