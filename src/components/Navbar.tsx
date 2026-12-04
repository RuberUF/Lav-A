interface NavbarProps {
  onRequestPickup: () => void;
}

export function Navbar({ onRequestPickup }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          <img
            src="/src/assets/images/logo_arny_emblem_1796342991324.jpg"
            alt="Logo de Lavandería ARNY"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-md object-contain border border-slate-200 bg-white shrink-0"
          />
          <span>Lavandería ARNY</span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <a
            href="#servicios"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Servicios
          </a>
          <a
            href="#delivery"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Delivery
          </a>
          <a
            href="#ubicacion"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Cómo llegar
          </a>
          <a
            href="#preguntas"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Preguntas
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onRequestPickup}
            className="px-4 py-2 text-sm font-medium text-white bg-sky-700 rounded-lg hover:bg-sky-800 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Solicitar recojo
          </button>
        </div>
      </div>
    </header>
  );
}
