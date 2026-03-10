import { MessageCircle, Clock, Bot } from "lucide-react";

const TEAM = [
  {
    name: "João Victor",
    role: "Consultor de Reservas",
    description:
      "Especialista em reservas e passeios. Atende com atenção personalizada para encontrar o apartamento ideal para você.",
    whatsapp: "5583314266649",
    whatsappDisplay: "(83) 3142-6649",
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310419663031552936/6x4Rfpd27jvBFKM6mu2Ri5/joao-victor_9d791b99.png",
    type: "human",
    badge: "Atendimento Humano",
    badgeIcon: <Clock size={12} />,
    hours: "Seg–Sex, 9h–18h",
    accentColor: "oklch(0.28 0.09 240)",
  },
  {
    name: "Dayana",
    role: "Consultora de Hospedagem",
    description:
      "Especialista em hospitalidade e experiência do hóspede. Garante que sua estadia seja perfeita do início ao fim.",
    whatsapp: "5583986326158",
    whatsappDisplay: "(83) 98632-6158",
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310419663031552936/6x4Rfpd27jvBFKM6mu2Ri5/dayana_7c069771.png",
    type: "human",
    badge: "Atendimento Humano",
    badgeIcon: <Clock size={12} />,
    hours: "Seg–Sex, 9h–18h",
    accentColor: "oklch(0.28 0.09 240)",
  },
  {
    name: "Angel",
    role: "Concierge Virtual",
    description:
      "Assistente virtual inteligente disponível 24h. Tire dúvidas, receba informações e acesse o motor de reservas a qualquer hora.",
    whatsapp: "5583987082580",
    whatsappDisplay: "(83) 98708-2580",
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310419663031552936/6x4Rfpd27jvBFKM6mu2Ri5/angel_3140d657.png",
    type: "virtual",
    badge: "IA Disponível 24h",
    badgeIcon: <Bot size={12} />,
    hours: "Disponível 24h por dia",
    accentColor: "oklch(0.72 0.12 75)",
  },
];

export default function TeamSection() {
  return (
    <section
      id="equipe"
      className="py-20 md:py-28"
      style={{ background: "oklch(0.18 0.04 230)" }}
      aria-labelledby="equipe-titulo"
    >
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-16">
          <p
            className="text-xs font-bold tracking-[0.25em] uppercase mb-3"
            style={{ color: "oklch(0.72 0.12 75)" }}
          >
            Nossa Equipe
          </p>
          <h2
            className="font-serif text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Estamos aqui para você
          </h2>
          <p className="text-white/65 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Escolha como prefere ser atendido. Nossa equipe combina atendimento humano
            especializado com tecnologia de inteligência artificial.
          </p>
        </div>

        {/* Team cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="group relative flex flex-col items-center text-center rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2"
              style={{
                background: "oklch(0.22 0.05 232)",
                border: `1px solid oklch(0.30 0.06 235)`,
                boxShadow: "0 4px 24px oklch(0 0 0 / 0.3)",
              }}
            >
              {/* Top accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ background: member.accentColor }}
              />

              {/* Avatar */}
              <div className="relative mt-8 mb-4 w-40 h-48 md:w-36 md:h-44 overflow-hidden">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role} da Angela Hospedagens`}
                  className="w-full h-full object-contain object-bottom"
                  loading="lazy"
                />
              </div>

              {/* Info */}
              <div className="px-6 pb-6 flex flex-col items-center gap-3 flex-1 w-full">
                {/* Badge */}
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: `${member.accentColor}22`,
                    color: member.accentColor,
                    border: `1px solid ${member.accentColor}44`,
                  }}
                >
                  {member.badgeIcon}
                  {member.badge}
                </span>

                <h3 className="font-serif text-xl font-bold text-white">{member.name}</h3>
                <p className="text-sm font-medium" style={{ color: "oklch(0.72 0.12 75)" }}>
                  {member.role}
                </p>
                <p className="text-sm text-white/60 leading-relaxed">{member.description}</p>

                {/* Hours */}
                <div className="flex items-center gap-1.5 text-xs text-white/45">
                  <Clock size={11} />
                  {member.hours}
                </div>

                {/* WhatsApp button */}
                <a
                  href={`https://wa.me/${member.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
                  style={{
                    background:
                      member.type === "virtual"
                        ? "linear-gradient(135deg, oklch(0.72 0.12 75), oklch(0.60 0.15 68))"
                        : "linear-gradient(135deg, #25D366, #128C7E)",
                    color: member.type === "virtual" ? "oklch(0.18 0.04 230)" : "white",
                  }}
                  aria-label={`Falar com ${member.name} pelo WhatsApp — ${member.whatsappDisplay}`}
                >
                  <MessageCircle size={16} />
                  Falar com {member.name.split(" ")[0]}
                </a>
                <span className="text-xs text-white/35">{member.whatsappDisplay}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
