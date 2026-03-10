import { MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-10 border-t"
      style={{
        background: "oklch(0.13 0.04 230)",
        borderColor: "oklch(0.25 0.05 235)",
      }}
      aria-label="Rodapé — Angela Hospedagens"
    >
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & tagline */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl font-bold text-white">Angela</span>
              <span
                className="text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: "oklch(0.72 0.12 75)" }}
              >
                Hospedagens
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs text-white/40">
              <MapPin size={11} />
              Praia de Cabo Branco, João Pessoa – PB
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6" aria-label="Links do rodapé">
            {[
              { label: "Apartamentos", id: "apartamentos" },
              { label: "Diferenciais", id: "diferenciais" },
              { label: "Nossa Equipe", id: "equipe" },
              { label: "Contato", id: "contato" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  const el = document.getElementById(item.id);
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-sm text-white/50 hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* WhatsApp */}
          <a
            href="https://wa.me/5583987082580"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
            aria-label="Contato via WhatsApp"
          >
            <MessageCircle size={16} />
            (83) 98708-2580
          </a>
        </div>

        <div
          className="mt-8 pt-6 text-center text-xs text-white/30"
          style={{ borderTop: "1px solid oklch(0.22 0.05 232)" }}
        >
          © {year} Angela Hospedagens. Todos os direitos reservados.
          <span className="mx-2">·</span>
          Praia de Cabo Branco, João Pessoa – PB
        </div>
      </div>
    </footer>
  );
}
