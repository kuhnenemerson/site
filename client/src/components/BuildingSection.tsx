import { Building2 } from "lucide-react";
import ApartmentCard from "./ApartmentCard";
import type { PMSBuilding } from "@/lib/pms-types";

interface BuildingSectionProps {
  building: PMSBuilding;
  focusedAptId?: string | null;
}

export default function BuildingSection({ building, focusedAptId }: BuildingSectionProps) {
  const apartments = building.apartments ?? [];
  if (apartments.length === 0) return null;

  const displayApartments =
    focusedAptId
      ? apartments.filter((a) => a.id === focusedAptId)
      : apartments;

  if (displayApartments.length === 0) return null;

  return (
    <div className="mb-16">
      {/* Building header */}
      <div
        className="relative rounded-2xl overflow-hidden mb-8"
        style={{ aspectRatio: "21/5" }}
      >
        {building.coverPhoto ? (
          <img
            src={building.coverPhoto}
            alt={`Fachada do ${building.name}`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.28 0.09 240), oklch(0.22 0.07 240))",
            }}
          />
        )}
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, oklch(0.18 0.04 230 / 0.85) 0%, oklch(0.18 0.04 230 / 0.5) 60%, transparent 100%)",
          }}
        />
        {/* Building info */}
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-10">
          <div className="flex items-center gap-2 mb-1">
            <Building2 size={18} style={{ color: "oklch(0.72 0.12 75)" }} />
            <span
              className="text-xs font-bold tracking-[0.2em] uppercase"
              style={{ color: "oklch(0.72 0.12 75)" }}
            >
              Empreendimento
            </span>
          </div>
          <h3
            className="font-serif text-2xl md:text-3xl font-bold text-white"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
          >
            {building.name}
          </h3>
          {building.description && (
            <p className="text-white/70 text-sm mt-1 max-w-lg line-clamp-2">
              {building.description}
            </p>
          )}
        </div>
      </div>

      {/* Apartments grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {displayApartments.map((apt) => (
          <ApartmentCard
            key={apt.id}
            apartment={apt}
            isFocused={apt.id === focusedAptId}
          />
        ))}
      </div>
    </div>
  );
}
