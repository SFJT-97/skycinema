"use client";

import { useState } from "react";
import { Send, MapPin } from "lucide-react";

type Tipo = "Sugerencia" | "Consulta";

export function Contacto() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [tipo, setTipo] = useState<Tipo>("Consulta");
  const [mensaje, setMensaje] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, tipo, mensaje, origen: "web" }),
      });
      if (!res.ok) throw new Error("Error al enviar");
      setStatus("ok");
      setNombre("");
      setEmail("");
      setMensaje("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="py-20 px-4 relative z-0">
      <div className="max-w-2xl mx-auto">
        <h2
          className="text-3xl sm:text-4xl font-normal text-slate-50 mb-2 text-center"
          style={{ fontFamily: "var(--font-limelight), sans-serif" }}
        >
          Contacto y sugerencias
        </h2>
        <p className="text-slate-400 text-center mb-10">
          Escribinos y te respondemos a la brevedad.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="nombre" className="block text-slate-300 text-sm mb-1">
              Nombre
            </label>
            <input
              id="nombre"
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400"
              placeholder="Tu nombre"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-slate-300 text-sm mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400"
              placeholder="tu@email.com"
            />
          </div>
          <div>
            <label htmlFor="tipo" className="block text-slate-300 text-sm mb-1">
              Tipo
            </label>
            <select
              id="tipo"
              value={tipo}
              onChange={(e) => setTipo(e.target.value as Tipo)}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400"
            >
              <option value="Consulta">Consulta</option>
              <option value="Sugerencia">Sugerencia</option>
            </select>
          </div>
          <div>
            <label htmlFor="mensaje" className="block text-slate-300 text-sm mb-1">
              Mensaje
            </label>
            <textarea
              id="mensaje"
              required
              rows={4}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 resize-none"
              placeholder="Tu mensaje..."
            />
          </div>
          {status === "ok" && (
            <p className="text-green-400 text-sm">¡Mensaje enviado! Te vamos a responder pronto.</p>
          )}
          {status === "error" && (
            <p className="text-red-400 text-sm">Hubo un error. Probá de nuevo en un ratito.</p>
          )}
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-amber-400 text-[#020617] font-semibold hover:bg-amber-300 disabled:opacity-50 transition-colors"
          >
            <Send className="w-4 h-4" />
            {status === "sending" ? "Enviando..." : "Enviar"}
          </button>
        </form>
        <div className="mt-10 flex items-center justify-center gap-2 text-slate-400 text-sm">
          <MapPin className="w-4 h-4 text-amber-400" />
          <span>San Juan, Argentina</span>
        </div>
      </div>
    </section>
  );
}
