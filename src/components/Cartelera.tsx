import Image from "next/image";
import { Calendar, Clock, Ticket } from "lucide-react";
import { getCartelera } from "@/lib/sheets";

function isValidImageUrl(s: string): boolean {
  try {
    const u = new URL(s);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export async function Cartelera() {
  const items = await getCartelera();

  return (
    <section id="cartelera" className="py-20 px-4 relative z-0">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-3xl sm:text-4xl font-normal text-slate-50 mb-2 text-center"
          style={{ fontFamily: "var(--font-limelight), sans-serif" }}
        >
          Cartelera
        </h2>
        <p className="text-slate-400 text-center mb-12">
          Las pelis de esta semana
        </p>
        {items.length === 0 ? (
          <div className="text-center py-16 text-slate-400 rounded-2xl border border-slate-700/50 bg-slate-800/20">
            <p>Pronto vas a poder ver la cartelera acá.</p>
            <p className="text-sm mt-2">Mientras tanto, pasate por redes o escribinos.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((row, i) => (
              <article
                key={`${row.Pelicula}-${row.Fecha}-${i}`}
                className="rounded-2xl overflow-hidden bg-slate-800/50 border border-slate-700/50 hover:border-amber-500/30 transition-colors"
              >
                {row.ImagenURL && isValidImageUrl(row.ImagenURL) ? (
                  <div className="relative aspect-[3/4] bg-slate-800">
                    <Image
                      src={row.ImagenURL}
                      alt={row.Pelicula}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <span
                      className={`absolute top-3 right-3 px-2 py-1 rounded text-xs font-medium ${
                        row.Estado === "Agotado"
                          ? "bg-red-500/90 text-white"
                          : "bg-amber-400/90 text-[#020617]"
                      }`}
                    >
                      {row.Estado}
                    </span>
                  </div>
                ) : (
                  <div className="aspect-[3/4] bg-slate-700 flex items-center justify-center">
                    <span className="text-slate-500 text-sm">{row.Pelicula}</span>
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-semibold text-slate-50 text-lg mb-2">
                    {row.Pelicula}
                  </h3>
                  <div className="flex flex-wrap gap-3 text-slate-400 text-sm">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {row.Fecha}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {row.Hora}
                    </span>
                    <span className="flex items-center gap-1">
                      <Ticket className="w-4 h-4" />
                      {row.Precio}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
