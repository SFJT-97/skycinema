import { MapPin } from "lucide-react";
import { MAP_EMBED_SRC } from "@/lib/map";

export function Ubicacion() {
  return (
    <section id="ubicacion" className="py-20 px-4 relative z-0">
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-3xl sm:text-4xl font-normal text-slate-50 mb-2 text-center"
          style={{ fontFamily: "var(--font-limelight), sans-serif" }}
        >
          Ubicación
        </h2>
        <p className="text-slate-400 text-center mb-8 flex items-center justify-center gap-2">
          <MapPin className="w-4 h-4 text-amber-400" />
          San Juan, Argentina
        </p>
        <div className="rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-800/30 shadow-xl">
          <iframe
            src={MAP_EMBED_SRC}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de Sky Cinema en Google Maps"
            className="w-full min-h-[280px] sm:min-h-[450px]"
          />
        </div>
      </div>
    </section>
  );
}
