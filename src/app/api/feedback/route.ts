import { appendContactoRow } from "@/lib/sheets";
import { NextRequest, NextResponse } from "next/server";

type Body = {
  nombre: string;
  email: string;
  tipo: "Sugerencia" | "Consulta";
  mensaje: string;
};

function validate(body: unknown): body is Body {
  return (
    typeof body === "object" &&
    body !== null &&
    "nombre" in body &&
    typeof (body as Body).nombre === "string" &&
    (body as Body).nombre.trim().length > 0 &&
    "email" in body &&
    typeof (body as Body).email === "string" &&
    (body as Body).email.trim().length > 0 &&
    "tipo" in body &&
    ((body as Body).tipo === "Sugerencia" || (body as Body).tipo === "Consulta") &&
    "mensaje" in body &&
    typeof (body as Body).mensaje === "string" &&
    (body as Body).mensaje.trim().length > 0
  );
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!validate(body)) {
    return NextResponse.json(
      { error: "Missing or invalid: nombre, email, tipo, mensaje" },
      { status: 400 }
    );
  }

  try {
    await appendContactoRow({
      nombre: body.nombre.trim(),
      email: body.email.trim(),
      tipo: body.tipo,
      mensaje: body.mensaje.trim(),
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.error("Sheets append error:", e);
    return NextResponse.json(
      {
        error: "Failed to save to spreadsheet",
        ...(process.env.NODE_ENV === "development" && { detail: message }),
      },
      { status: 502 }
    );
  }
}
