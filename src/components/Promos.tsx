import { FileText } from "lucide-react";
import { getPromos } from "@/lib/sheets";

export async function Promos() {
  const items = await getPromos();

  return (
    <section id="promos" className="py-20 px-4 relative z-0">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-3xl sm:text-4xl font-normal text-slate-50 mb-2 text-center"
          style={{ fontFamily: "var(--font-limelight), sans-serif" }}
        >
          Combos para compartir
        </h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
          No hay cine sin algo rico. Bajate nuestro menú y elegí tu combo antes
          de venir.
        </p>
        {items.length === 0 ? (
          <div className="text-center py-16 text-slate-400 rounded-2xl border border-slate-700/50 bg-slate-800/20">
            <p>Pronto vas a encontrar los combos acá.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((row, i) => (
              <article
                key={`${row.NombreCombo}-${i}`}
                className="rounded-2xl p-6 bg-slate-800/50 border border-slate-700/50 hover:border-amber-500/30 transition-colors flex flex-col"
              >
                <h3 className="font-semibold text-amber-400 text-xl mb-2">
                  {row.NombreCombo}
                </h3>
                <p className="text-slate-300 flex-1 mb-4">{row.Descripcion}</p>
                <p className="text-slate-50 font-semibold mb-4">{row.Precio}</p>
                {row.PdfLink ? (
                  <a
                    href={row.PdfLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 text-sm font-medium"
                  >
                    <FileText className="w-4 h-4" />
                    Ver menú (PDF)
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
