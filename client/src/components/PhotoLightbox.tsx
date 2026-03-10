import { useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { PMSPhoto } from "@/lib/pms-types";

interface PhotoLightboxProps {
  photos: PMSPhoto[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
  apartmentName: string;
}

export default function PhotoLightbox({
  photos,
  currentIndex,
  onClose,
  onNavigate,
  apartmentName,
}: PhotoLightboxProps) {
  const total = photos.length;

  const goNext = useCallback(() => {
    onNavigate((currentIndex + 1) % total);
  }, [currentIndex, total, onNavigate]);

  const goPrev = useCallback(() => {
    onNavigate((currentIndex - 1 + total) % total);
  }, [currentIndex, total, onNavigate]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, goNext, goPrev]);

  const photo = photos[currentIndex];
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.93)" }}
      role="dialog"
      aria-modal="true"
      aria-label={`Galeria de fotos — ${apartmentName}`}
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
        style={{ background: "rgba(255,255,255,0.15)", color: "white" }}
        aria-label="Fechar galeria"
      >
        <X size={20} />
      </button>

      {/* Counter */}
      <div
        className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-sm font-medium text-white"
        style={{ background: "rgba(255,255,255,0.15)" }}
      >
        {currentIndex + 1} / {total}
      </div>

      {/* Prev button */}
      {total > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); goPrev(); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{ background: "rgba(255,255,255,0.15)", color: "white" }}
          aria-label="Foto anterior"
        >
          <ChevronLeft size={24} />
        </button>
      )}

      {/* Image */}
      <div
        className="relative max-w-5xl max-h-[85vh] mx-16 flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photo.url}
          alt={photo.caption || `Foto ${currentIndex + 1} de ${apartmentName}`}
          className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
          loading="lazy"
        />
        {photo.caption && (
          <div
            className="absolute bottom-0 left-0 right-0 px-4 py-3 text-sm text-white/80 text-center rounded-b-lg"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}
          >
            {photo.caption}
          </div>
        )}
      </div>

      {/* Next button */}
      {total > 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); goNext(); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{ background: "rgba(255,255,255,0.15)", color: "white" }}
          aria-label="Próxima foto"
        >
          <ChevronRight size={24} />
        </button>
      )}

      {/* Thumbnail strip */}
      {total > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 px-4">
          {photos.slice(0, 8).map((p, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); onNavigate(i); }}
              className={`w-12 h-9 rounded overflow-hidden transition-all ${
                i === currentIndex ? "ring-2 ring-white scale-110" : "opacity-50 hover:opacity-80"
              }`}
              aria-label={`Ver foto ${i + 1}`}
            >
              <img
                src={p.url}
                alt={p.caption || `Miniatura ${i + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
          {total > 8 && (
            <div className="w-12 h-9 rounded flex items-center justify-center text-xs text-white/60"
              style={{ background: "rgba(255,255,255,0.1)" }}>
              +{total - 8}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
