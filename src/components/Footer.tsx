function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="text-slate-400 hover:text-amber-400 transition-colors"
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-slate-800/80 relative z-0">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="text-slate-400" style={{ fontFamily: "var(--font-monoton), sans-serif" }}>Sky Cinema</span>. San Juan, Argentina.
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-6">
          <NavLink href="#cartelera">Cartelera</NavLink>
          <NavLink href="#galeria">Galería</NavLink>
          <NavLink href="#promos">Promos</NavLink>
          <NavLink href="#nosotros">Nosotros</NavLink>
          <NavLink href="#ubicacion">Ubicación</NavLink>
          <NavLink href="#contacto">Contacto</NavLink>
        </nav>
      </div>
    </footer>
  );
}
