import { useState, useEffect, useMemo } from "react";
import { Search, X, Loader2, AlertCircle, CalendarCheck } from "lucide-react";
import { usePMSData } from "@/hooks/use-pms-data";
import BuildingSection from "./BuildingSection";

export default function ApartamentosSection() {
  const { data: buildings, isLoading, error } = usePMSData();
  const [search, setSearch] = useState("");
  const [focusedAptId, setFocusedAptId] = useState<string | null>(null);

  // Handle hash navigation (#apt-{id})
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith("#apt-")) {
      const id = hash.replace("#apt-", "");
      setFocusedAptId(id);
      // Scroll to the element after data loads
      setTimeout(() => {
        const el = document.getElementById(`apt-${id}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 500);
    }
  }, [buildings]);

  // Filter buildings/apartments by search
  const filteredBuildings = useMemo(() => {
    if (!buildings) return [];
    if (!search.trim()) return buildings;

    const q = search.toLowerCase().trim();
    return buildings
      .map((building) => ({
        ...building,
        apartments: building.apartments.filter(
          (apt) =>
            apt.name.toLowerCase().includes(q) ||
            apt.id.toLowerCase().includes(q) ||
            apt.description?.toLowerCase().includes(q)
        ),
      }))
      .filter((b) => b.apartments.length > 0);
  }, [buildings, search]);

  const totalApartments = useMemo(
    () => (buildings ?? []).reduce((acc, b) => acc + b.apartments.length, 0),
    [buildings]
  );

  const clearFocus = () => {
    setFocusedAptId(null);
    window.history.pushState(null, "", window.location.pathname);
  };

  return (
    <section
      id="apartamentos"
      className="py-20 md:py-28"
      style={{ background: "oklch(0.98 0.005 220)" }}
      aria-labelledby="apartamentos-titulo"
    >
      <div className="container max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <p
            className="text-xs font-bold tracking-[0.25em] uppercase mb-3"
            style={{ color: "oklch(0.72 0.12 75)" }}
          >
            Nossos Espaços
          </p>
          <h2
            id="apartamentos-titulo"
            className="font-serif text-3xl md:text-5xl font-bold mb-4"
            style={{ color: "oklch(0.18 0.04 230)" }}
          >
            Apartamentos & Flats
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-2"
            style={{ color: "oklch(0.45 0.03 230)" }}>
            Escolha o apartamento ideal para sua estadia à beira-mar em Cabo Branco.
          </p>
          {totalApartments > 0 && (
            <p className="text-sm" style={{ color: "oklch(0.65 0.03 230)" }}>
              {totalApartments} apartamento{totalApartments !== 1 ? "s" : ""} disponíve{totalApartments !== 1 ? "is" : "l"}
            </p>
          )}
        </div>

        {/* Search bar */}
        <div className="relative max-w-lg mx-auto mb-10">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: "oklch(0.65 0.03 230)" }}
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar apartamento (ex: 404, Studio, Cobertura...)"
            className="w-full pl-11 pr-10 py-3.5 rounded-full text-sm outline-none transition-all"
            style={{
              background: "white",
              border: "1.5px solid oklch(0.88 0.01 220)",
              color: "oklch(0.18 0.04 230)",
              boxShadow: "0 2px 12px oklch(0.18 0.04 230 / 0.06)",
            }}
            aria-label="Buscar apartamento por nome ou número"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
              style={{ color: "oklch(0.65 0.03 230)" }}
              aria-label="Limpar busca"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Focused mode banner */}
        {focusedAptId && (
          <div
            className="flex items-center justify-between px-4 py-3 rounded-xl mb-8 text-sm"
            style={{
              background: "oklch(0.72 0.12 75 / 0.12)",
              border: "1px solid oklch(0.72 0.12 75 / 0.3)",
              color: "oklch(0.35 0.08 75)",
            }}
          >
            <span>Exibindo apartamento específico do link compartilhado.</span>
            <button
              onClick={clearFocus}
              className="font-semibold hover:underline ml-4 flex-shrink-0"
              aria-label="Ver todos os apartamentos"
            >
              Ver todos
            </button>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2
              size={40}
              className="animate-spin"
              style={{ color: "oklch(0.72 0.12 75)" }}
            />
            <p style={{ color: "oklch(0.52 0.03 230)" }}>
              Carregando apartamentos...
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            className="flex flex-col items-center justify-center py-16 gap-4 rounded-2xl"
            style={{
              background: "oklch(0.97 0.01 25)",
              border: "1px solid oklch(0.88 0.05 25)",
            }}
          >
            <AlertCircle size={40} style={{ color: "oklch(0.55 0.18 25)" }} />
            <p className="font-semibold" style={{ color: "oklch(0.35 0.1 25)" }}>
              Não foi possível carregar os apartamentos.
            </p>
            <p className="text-sm text-center max-w-sm" style={{ color: "oklch(0.52 0.08 25)" }}>
              Por favor, tente novamente mais tarde ou entre em contato via WhatsApp.
            </p>
          </div>
        )}

        {/* Empty search */}
        {!isLoading && !error && search && filteredBuildings.length === 0 && (
          <div className="text-center py-16">
            <p className="font-semibold mb-2" style={{ color: "oklch(0.35 0.05 230)" }}>
              Nenhum apartamento encontrado para "{search}".
            </p>
            <button
              onClick={() => setSearch("")}
              className="text-sm font-medium hover:underline"
              style={{ color: "oklch(0.72 0.12 75)" }}
            >
              Limpar busca
            </button>
          </div>
        )}

        {/* Buildings list */}
        {!isLoading && !error && filteredBuildings.map((building) => (
          <BuildingSection
            key={building.id}
            building={building}
            focusedAptId={focusedAptId}
          />
        ))}

        {/* CTA */}
        {!isLoading && !error && filteredBuildings.length > 0 && (
          <div className="text-center mt-8 pt-8"
            style={{ borderTop: "1px solid oklch(0.88 0.01 220)" }}>
            <p className="text-sm mb-4" style={{ color: "oklch(0.52 0.03 230)" }}>
              Não encontrou o que procura? Verifique disponibilidade diretamente no motor de reservas.
            </p>
            <a
              href="https://pms.angelahospedagens.com.br/search"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all hover:scale-105 hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg, oklch(0.28 0.09 240), oklch(0.22 0.07 240))",
                color: "white",
              }}
              aria-label="Verificar disponibilidade no motor de reservas"
            >
              <CalendarCheck size={16} />
              Ver Disponibilidade
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
