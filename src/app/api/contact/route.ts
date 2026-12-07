import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  interests?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Expected JSON." },
      { status: 400 }
    );
  }

  // Hidden honeypot check: silently accept bot submissions without processing
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: true, message: "Message received! I'll get back to you soon." },
      { status: 200 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const interests = Array.isArray(body.interests)
    ? body.interests
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
        .slice(0, 6)
    : [];

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Name must be 100 characters or fewer." },
      { status: 400 }
    );
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please write a message of at least 10 characters.",
      },
      { status: 400 }
    );
  }

  if (message.length > 3000) {
    return NextResponse.json(
      { ok: false, error: "Message must be 3000 characters or fewer." },
      { status: 400 }
    );
  }

  // Log validated message server-side
  // TODO: Connect Resend through RESEND_API_KEY in .env.local to email payalnkapse1720@gmail.com
  console.info("[contact] New inquiry received:", {
    name,
    email,
    interests,
    message,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json(
    { ok: true, message: "Message received! I'll get back to you within 24 hours." },
    { status: 200 }
  );
}
