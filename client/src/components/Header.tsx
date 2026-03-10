import { useState, useEffect } from "react";
import { Menu, X, CalendarCheck } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[oklch(0.18_0.04_230/0.97)] backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 group"
              aria-label="Angela Hospedagens - Ir para o topo"
            >
              <div className="flex flex-col leading-none">
                <span
                  className="font-serif text-xl md:text-2xl font-bold text-white"
                  style={{ textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}
                >
                  Angela
                </span>
                <span className="text-[oklch(0.72_0.12_75)] text-xs md:text-sm font-semibold tracking-[0.2em] uppercase">
                  Hospedagens
                </span>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
              {[
                { label: "Apartamentos", id: "apartamentos" },
                { label: "Diferenciais", id: "diferenciais" },
                { label: "Nossa Equipe", id: "equipe" },
                { label: "Contato", id: "contato" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="text-white/85 hover:text-[oklch(0.72_0.12_75)] text-sm font-medium transition-colors duration-200 relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[oklch(0.72_0.12_75)] group-hover:w-full transition-all duration-300" />
                </button>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="https://pms.angelahospedagens.com.br/search"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
                style={{
                  background: "linear-gradient(135deg, oklch(0.72 0.12 75), oklch(0.62 0.14 70))",
                  color: "oklch(0.18 0.04 230)",
                }}
                aria-label="Verificar disponibilidade e fazer reserva"
              >
                <CalendarCheck size={16} />
                Reservar Agora
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 md:hidden ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
        <div
          className={`absolute top-16 left-0 right-0 transition-transform duration-300 ${
            isMenuOpen ? "translate-y-0" : "-translate-y-4"
          }`}
          style={{ background: "oklch(0.18 0.04 230)" }}
        >
          <nav className="flex flex-col p-6 gap-4" aria-label="Menu mobile">
            {[
              { label: "Apartamentos", id: "apartamentos" },
              { label: "Diferenciais", id: "diferenciais" },
              { label: "Nossa Equipe", id: "equipe" },
              { label: "Contato", id: "contato" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-white/85 hover:text-[oklch(0.72_0.12_75)] text-lg font-medium py-2 text-left border-b border-white/10 transition-colors"
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://pms.angelahospedagens.com.br/search"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold text-base mt-2"
              style={{
                background: "linear-gradient(135deg, oklch(0.72 0.12 75), oklch(0.62 0.14 70))",
                color: "oklch(0.18 0.04 230)",
              }}
              onClick={() => setIsMenuOpen(false)}
            >
              <CalendarCheck size={18} />
              Reservar Agora
            </a>
          </nav>
        </div>
      </div>
    </>
  );
}
