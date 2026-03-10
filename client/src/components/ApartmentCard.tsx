import { useState, useCallback } from "react";
import { Users, BedDouble, Camera, Link2, Check, MessageCircle } from "lucide-react";
import PhotoLightbox from "./PhotoLightbox";
import type { PMSApartment } from "@/lib/pms-types";

interface ApartmentCardProps {
  apartment: PMSApartment;
  isFocused?: boolean;
}

export default function ApartmentCard({ apartment, isFocused }: ApartmentCardProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const photos = apartment.photos ?? [];
  const mainPhoto = photos[0];

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#apt-${apartment.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const whatsappMsg = encodeURIComponent(
    `Olá! Tenho interesse no apartamento *${apartment.name}*. Poderia me dar mais informações?`
  );

  return (
    <>
      <article
        id={`apt-${apartment.id}`}
        className={`group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
          isFocused ? "ring-2 ring-[oklch(0.72_0.12_75)]" : ""
        }`}
        style={{
          background: "white",
          border: "1px solid oklch(0.88 0.01 220)",
          boxShadow: "0 2px 12px oklch(0.18 0.04 230 / 0.08)",
        }}
        aria-label={`Apartamento ${apartment.name}`}
      >
        {/* Photo area */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 cursor-pointer"
          onClick={() => photos.length > 0 && openLightbox(0)}>
          {mainPhoto ? (
            <img
              src={mainPhoto.url}
              alt={`Vista principal do apartamento ${apartment.name}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center"
              style={{ background: "oklch(0.94 0.01 220)" }}>
              <Camera size={40} style={{ color: "oklch(0.72 0.12 75)" }} />
            </div>
          )}

          {/* Photo count badge */}
          {photos.length > 0 && (
            <div
              className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-white"
              style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
            >
              <Camera size={12} />
              {photos.length} fotos
            </div>
          )}
        </div>

        {/* Thumbnail strip */}
        {photos.length > 1 && (
          <div className="flex gap-1 px-3 pt-2">
            {photos.slice(1, 5).map((photo, i) => (
              <button
                key={i}
                onClick={() => openLightbox(i + 1)}
                className="relative flex-1 aspect-[4/3] rounded-md overflow-hidden hover:opacity-90 transition-opacity"
                aria-label={`Ver foto ${i + 2} do apartamento ${apartment.name}`}
              >
                <img
                  src={photo.url}
                  alt={photo.caption || `Foto ${i + 2} de ${apartment.name}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {i === 3 && photos.length > 5 && (
                  <div className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold"
                    style={{ background: "rgba(0,0,0,0.55)" }}>
                    +{photos.length - 5}
                  </div>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Info */}
        <div className="p-4">
          <h4
            className="font-serif text-lg font-bold mb-1 leading-tight"
            style={{ color: "oklch(0.18 0.04 230)" }}
          >
            {apartment.name}
          </h4>

          {apartment.description && (
            <p className="text-sm leading-relaxed mb-3 line-clamp-2"
              style={{ color: "oklch(0.52 0.03 230)" }}>
              {apartment.description}
            </p>
          )}

          {/* Capacity */}
          <div className="flex items-center gap-4 mb-3">
            {apartment.guests > 0 && (
              <div className="flex items-center gap-1.5 text-sm font-medium"
                style={{ color: "oklch(0.72 0.12 75)" }}>
                <Users size={15} />
                {apartment.guests} hóspede{apartment.guests !== 1 ? "s" : ""}
              </div>
            )}
            {apartment.bedrooms > 0 && (
              <div className="flex items-center gap-1.5 text-sm font-medium"
                style={{ color: "oklch(0.72 0.12 75)" }}>
                <BedDouble size={15} />
                {apartment.bedrooms} quarto{apartment.bedrooms !== 1 ? "s" : ""}
              </div>
            )}
          </div>

          {/* Amenities */}
          {apartment.amenities.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {apartment.amenities.slice(0, 5).map((amenity, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                  style={{
                    background: "oklch(0.94 0.01 220)",
                    color: "oklch(0.35 0.05 230)",
                  }}
                >
                  {amenity}
                </span>
              ))}
              {apartment.amenities.length > 5 && (
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                  style={{
                    background: "oklch(0.94 0.01 220)",
                    color: "oklch(0.52 0.03 230)",
                  }}
                >
                  +{apartment.amenities.length - 5}
                </span>
              )}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-2">
            <a
              href={`https://wa.me/5583987082580?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, oklch(0.28 0.09 240), oklch(0.22 0.07 240))",
                color: "white",
              }}
              aria-label={`Consultar disponibilidade do apartamento ${apartment.name} via WhatsApp`}
            >
              <MessageCircle size={15} />
              Consultar
            </a>

            <button
              onClick={copyLink}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-105"
              style={{
                background: copied ? "oklch(0.72 0.12 75 / 0.15)" : "oklch(0.94 0.01 220)",
                color: copied ? "oklch(0.72 0.12 75)" : "oklch(0.45 0.03 230)",
                border: `1px solid ${copied ? "oklch(0.72 0.12 75 / 0.3)" : "transparent"}`,
              }}
              aria-label={`Copiar link do apartamento ${apartment.name}`}
            >
              {copied ? <Check size={15} /> : <Link2 size={15} />}
              {copied ? "Copiado!" : "Copiar link"}
            </button>
          </div>
        </div>
      </article>

      {/* Lightbox */}
      {lightboxIndex !== null && photos.length > 0 && (
        <PhotoLightbox
          photos={photos}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onNavigate={setLightboxIndex}
          apartmentName={apartment.name}
        />
      )}
    </>
  );
}
