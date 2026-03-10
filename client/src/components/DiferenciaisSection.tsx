import { MapPin, Shield, Wifi, Star, MessageCircle, Waves } from "lucide-react";

const DIFERENCIAIS = [
  {
    icon: <MapPin size={28} />,
    title: "Localização Privilegiada",
    description:
      "A poucos passos da Praia de Cabo Branco, o ponto mais oriental das Américas. Acorde com o mar pela janela.",
  },
  {
    icon: <Shield size={28} />,
    title: "Segurança 24h",
    description:
      "Portaria e monitoramento 24 horas por dia para garantir sua tranquilidade e a de sua família.",
  },
  {
    icon: <Wifi size={28} />,
    title: "Wi-Fi de Alta Velocidade",
    description:
      "Internet de alta velocidade em todos os apartamentos. Trabalhe remotamente ou entretenha-se sem limitações.",
  },
  {
    icon: <Star size={28} />,
    title: "Conforto & Qualidade",
    description:
      "Apartamentos mobiliados com cuidado, equipados com tudo que você precisa para uma estadia perfeita.",
  },
  {
    icon: <MessageCircle size={28} />,
    title: "Atendimento Personalizado",
    description:
      "Equipe dedicada e concierge virtual disponível 24h. Seu conforto é nossa prioridade.",
  },
  {
    icon: <Waves size={28} />,
    title: "Vista para o Mar",
    description:
      "Desfrute de vistas deslumbrantes do Atlântico. Cada amanhecer é uma experiência única e inesquecível.",
  },
];

export default function DiferenciaisSection() {
  return (
    <section
      id="diferenciais"
      className="py-20 md:py-28"
      style={{ background: "oklch(0.96 0.008 220)" }}
      aria-labelledby="diferenciais-titulo"
    >
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-16">
          <p
            className="text-xs font-bold tracking-[0.25em] uppercase mb-3"
            style={{ color: "oklch(0.72 0.12 75)" }}
          >
            Por que nos escolher
          </p>
          <h2
            id="diferenciais-titulo"
            className="font-serif text-3xl md:text-5xl font-bold mb-4"
            style={{ color: "oklch(0.18 0.04 230)" }}
          >
            Nossos Diferenciais
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "oklch(0.45 0.03 230)" }}>
            Mais do que hospedagem, oferecemos uma experiência completa à beira-mar com
            conforto, segurança e atendimento de excelência.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {DIFERENCIAIS.map((item, i) => (
            <div
              key={i}
              className="group p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{
                background: "white",
                border: "1px solid oklch(0.88 0.01 220)",
              }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "oklch(0.28 0.09 240 / 0.08)",
                  color: "oklch(0.28 0.09 240)",
                }}
              >
                {item.icon}
              </div>
              <h3
                className="font-serif text-lg font-bold mb-2"
                style={{ color: "oklch(0.18 0.04 230)" }}
              >
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "oklch(0.52 0.03 230)" }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
