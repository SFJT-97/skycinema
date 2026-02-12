import { Hero } from "@/components/Hero";
import { Cartelera } from "@/components/Cartelera";
import { Galeria } from "@/components/Galeria";
import { Promos } from "@/components/Promos";
import { Nosotros } from "@/components/Nosotros";
import { Ubicacion } from "@/components/Ubicacion";
import { Contacto } from "@/components/Contacto";
import { Footer } from "@/components/Footer";
import { Chatbot } from "@/components/Chatbot";

export default function Home() {
  return (
    <main>
      <Hero />
      <Cartelera />
      <Galeria />
      <Promos />
      <Nosotros />
      <Ubicacion />
      <Contacto />
      <Footer />
      <Chatbot />
    </main>
  );
}
