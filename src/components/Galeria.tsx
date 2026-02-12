import Image from "next/image";

const PLACEHOLDER_IMAGES = [
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1517604931442-7e0c8ed3843a?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=600&h=400&fit=crop",
];

export function Galeria() {
  return (
    <section id="galeria" className="py-20 px-4 relative z-0">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-3xl sm:text-4xl font-normal text-slate-50 mb-2 text-center"
          style={{ fontFamily: "var(--font-limelight), sans-serif" }}
        >
          Galería
        </h2>
        <p className="text-slate-400 text-center mb-12">
          La experiencia bajo las estrellas
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLACEHOLDER_IMAGES.map((src, i) => (
            <div
              key={i}
              className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-800"
            >
              <Image
                src={src}
                alt={`Galería ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
