import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LogOut, MessageSquare } from "lucide-react";

export default async function AdminPage() {
  const supabase = await createClient();
  if (!supabase) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <p className="text-slate-400">
          Configurá Supabase en .env.local para ver los datos de feedback.
        </p>
      </div>
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/admin/login");
  }

  const { data: feedback, error } = await supabase
    .from("feedback")
    .select("id, nombre, email, tipo, mensaje, origen, created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  async function signOut() {
    "use server";
    const supabase = await createClient();
    if (supabase) await supabase.auth.signOut();
    redirect("/admin/login");
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-slate-50 flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-amber-400" />
          Panel Admin · Feedback
        </h1>
        <form action={signOut}>
          <button
            type="submit"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-slate-100 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Salir
          </button>
        </form>
      </div>

      <p className="text-slate-400 text-sm mb-6">
        Consultas y sugerencias enviadas desde el formulario de contacto y el chatbot.
      </p>

      {error ? (
        <div className="rounded-lg border border-red-500/50 bg-red-500/10 p-4 text-red-400">
          <p>Error al cargar: {error.message}</p>
          <p className="text-sm mt-2">
            Creá la tabla <code className="bg-slate-800 px-1 rounded">feedback</code> en Supabase con columnas: id (uuid, default gen_random_uuid()), created_at (timestamptz, default now()), nombre (text), email (text nullable), tipo (text), mensaje (text), origen (text nullable).
          </p>
        </div>
      ) : !feedback || feedback.length === 0 ? (
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-8 text-center text-slate-400">
          <p>Aún no hay mensajes.</p>
          <p className="text-sm mt-2">
            Los datos también se envían al webhook de n8n (N8N_WEBHOOK_FEEDBACK) si está configurado.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-700">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800 text-slate-300">
              <tr>
                <th className="px-4 py-3 font-medium">Fecha</th>
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Tipo</th>
                <th className="px-4 py-3 font-medium">Origen</th>
                <th className="px-4 py-3 font-medium">Mensaje</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {feedback.map((row) => (
                <tr key={row.id} className="bg-slate-800/30 hover:bg-slate-800/50">
                  <td className="px-4 py-3 text-slate-400 whitespace-nowrap">
                    {row.created_at
                      ? new Date(row.created_at).toLocaleString("es-AR")
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-slate-200">{row.nombre}</td>
                  <td className="px-4 py-3 text-slate-400">{row.email ?? "—"}</td>
                  <td className="px-4 py-3 text-slate-300">{row.tipo}</td>
                  <td className="px-4 py-3 text-slate-400">{row.origen ?? "web"}</td>
                  <td className="px-4 py-3 text-slate-300 max-w-xs truncate">
                    {row.mensaje}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-6 text-slate-500 text-sm">
        <Link href="/" className="text-amber-400 hover:text-amber-300">
          Volver al sitio
        </Link>
      </p>
    </div>
  );
}
