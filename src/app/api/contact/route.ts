import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  topic?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";
    const company = body.company?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const topic = body.topic?.trim() ?? "Consulta general";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Por favor ingrese su nombre completo." },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Por favor ingrese un correo electrónico válido." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: "Por favor incluya un breve detalle de su requerimiento." },
        { status: 400 }
      );
    }

    // Ready for future Nodemailer / Supabase persistence integration when backend is wired
    console.info("[NYS Comercial Contact Inquiry]", {
      receivedAt: new Date().toISOString(),
      name,
      company,
      email,
      phone,
      topic,
      messageLength: message.length,
    });

    return NextResponse.json(
      { ok: true, message: "Consulta recibida correctamente." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Solicitud inválida. Intente nuevamente." },
      { status: 400 }
    );
  }
}
