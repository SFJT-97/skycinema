import { Heart } from "lucide-react";

export function Nosotros() {
  return (
    <section id="nosotros" className="py-20 px-4 relative z-0">
      <div className="max-w-3xl mx-auto text-center">
        <h2
          className="text-3xl sm:text-4xl font-normal text-slate-50 mb-6"
          style={{ fontFamily: "var(--font-limelight), sans-serif" }}
        >
          Sobre nosotros
        </h2>
        <p className="text-slate-300 text-lg leading-relaxed flex items-start gap-2">
          <Heart className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
          Somos un equipo familiar que ama el cine. Queremos que vuelvas a
          disfrutar de ver una peli como antes: sin prisas, bajo las estrellas y
          con la gente que querés.
        </p>
      </div>
    </section>
  );
}
