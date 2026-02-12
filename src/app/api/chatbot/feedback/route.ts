import { appendContactoRow } from "@/lib/sheets";
import { NextRequest, NextResponse } from "next/server";

type Body = {
  nombre: string;
  mensaje: string;
};

function validate(body: unknown): body is Body {
  return (
    typeof body === "object" &&
    body !== null &&
    "nombre" in body &&
    typeof (body as Body).nombre === "string" &&
    (body as Body).nombre.trim().length > 0 &&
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
      { error: "Missing or invalid: nombre, mensaje" },
      { status: 400 }
    );
  }

  try {
    await appendContactoRow({
      nombre: body.nombre.trim(),
      email: "",
      tipo: "Consulta",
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
