import { ChevronDown, CalendarCheck, MapPin } from "lucide-react";

const CABO_BRANCO_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663031552936/6x4Rfpd27jvBFKM6mu2Ri5/cabo-branco_9a38ef4f.webp";

export default function HeroSection() {
  const scrollToApartamentos = () => {
    const el = document.getElementById("apartamentos");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Seção principal — Angela Hospedagens em Cabo Branco"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={CABO_BRANCO_IMG}
          alt="Vista aérea da Praia de Cabo Branco em João Pessoa, Paraíba — mar azul turquesa e orla urbanizada"
          className="w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        {/* Multi-layer overlay for elegance */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.18 0.04 230 / 0.75) 0%, oklch(0.18 0.04 230 / 0.55) 40%, oklch(0.18 0.04 230 / 0.70) 100%)",
          }}
        />
        {/* Golden shimmer at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32"
          style={{
            background:
              "linear-gradient(to top, oklch(0.18 0.04 230 / 0.9), transparent)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container text-center text-white px-4 py-20">
        {/* Location badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-medium"
          style={{
            background: "oklch(0.72 0.12 75 / 0.15)",
            border: "1px solid oklch(0.72 0.12 75 / 0.4)",
            color: "oklch(0.88 0.1 75)",
          }}
        >
          <MapPin size={14} />
          Praia de Cabo Branco • João Pessoa, PB
        </div>

        {/* Main heading */}
        <h1
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}
        >
          Sua casa
          <br />
          <span style={{ color: "oklch(0.82 0.14 75)" }}>fora de casa</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl lg:text-2xl text-white/85 max-w-2xl mx-auto mb-4 font-light leading-relaxed">
          Apartamentos e flats com conforto, elegância e localização privilegiada à beira-mar.
        </p>
        <p className="text-base md:text-lg text-white/70 max-w-xl mx-auto mb-12 font-light">
          Viva a experiência única de acordar com o mar de Cabo Branco pela janela.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://pms.angelahospedagens.com.br/search"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.12 75), oklch(0.60 0.15 68))",
              color: "oklch(0.18 0.04 230)",
              boxShadow: "0 4px 24px oklch(0.72 0.12 75 / 0.4)",
            }}
            aria-label="Verificar disponibilidade e fazer reserva online"
          >
            <CalendarCheck size={22} className="group-hover:rotate-12 transition-transform" />
            Verificar Disponibilidade
          </a>

          <button
            onClick={scrollToApartamentos}
            className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105"
            style={{
              background: "oklch(1 0 0 / 0.12)",
              border: "1.5px solid oklch(1 0 0 / 0.35)",
              color: "white",
            }}
            aria-label="Ver apartamentos disponíveis"
          >
            Ver Apartamentos
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mt-16 pt-8"
          style={{ borderTop: "1px solid oklch(1 0 0 / 0.15)" }}
        >
          {[
            { value: "100%", label: "À beira-mar" },
            { value: "24h", label: "Atendimento" },
            { value: "Wi-Fi", label: "Alta velocidade" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold font-serif"
                style={{ color: "oklch(0.82 0.14 75)" }}>
                {stat.value}
              </div>
              <div className="text-sm text-white/65 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToApartamentos}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Rolar para ver apartamentos"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
