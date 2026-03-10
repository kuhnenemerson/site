import { MessageCircle, CalendarCheck, ArrowRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contato"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: "oklch(0.18 0.04 230)" }}
      aria-labelledby="contato-titulo"
    >
      {/* Decorative elements */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "oklch(0.72 0.12 75)" }}
      />

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <p
            className="text-xs font-bold tracking-[0.25em] uppercase mb-3"
            style={{ color: "oklch(0.72 0.12 75)" }}
          >
            Fale Conosco
          </p>
          <h2
            id="contato-titulo"
            className="font-serif text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Pronto para reservar?
          </h2>
          <p className="text-white/65 text-base md:text-lg leading-relaxed mb-12">
            Entre em contato com nossa equipe ou acesse diretamente o motor de reservas para
            verificar disponibilidade e garantir seu apartamento à beira-mar.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://pms.angelahospedagens.com.br/search"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-base transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{
                background: "linear-gradient(135deg, oklch(0.72 0.12 75), oklch(0.60 0.15 68))",
                color: "oklch(0.18 0.04 230)",
                boxShadow: "0 4px 24px oklch(0.72 0.12 75 / 0.3)",
              }}
              aria-label="Acessar motor de reservas online"
            >
              <CalendarCheck size={20} />
              Reservar Online
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>

            <a
              href="https://wa.me/5583987082580"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105"
              style={{
                background: "oklch(1 0 0 / 0.08)",
                border: "1.5px solid oklch(1 0 0 / 0.25)",
                color: "white",
              }}
              aria-label="Falar com a Angel pelo WhatsApp"
            >
              <MessageCircle size={20} />
              Falar com a Angel
            </a>
          </div>

          {/* Info */}
          <p className="mt-8 text-sm text-white/40">
            Atendimento humano disponível de segunda a sexta, das 9h às 18h.
            <br />
            A Angel (concierge virtual) atende 24h por dia.
          </p>
        </div>
      </div>
    </section>
  );
}
