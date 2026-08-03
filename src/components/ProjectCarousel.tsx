import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ProjectCarouselProps {
  images: string[];
}

export const ProjectCarousel: React.FC<ProjectCarouselProps> = ({ images }) => {
  const [current, setCurrent] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case "Escape":
          setIsOpen(false);
          break;
        case "ArrowLeft":
          previous();
          break;
        case "ArrowRight":
          next();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, current]);

  if (!images || images.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center rounded-sm border border-white/10 bg-zinc-950 text-sm text-zinc-500">
        Aucune image disponible
      </div>
    );
  }

  const previous = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      {/* Aperçu */}
      <div className="group relative overflow-hidden rounded-sm border border-white/10 bg-zinc-950">
        <img
          src={images[current]}
          alt={`Capture ${current + 1}`}
          onClick={() => setIsOpen(true)}
          className="h-[300px] w-full cursor-zoom-in object-contain transition-transform duration-500 group-hover:scale-105"
        />

        <div className="pointer-events-none absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/0" />

        {/* Bouton précédent */}
        {images.length > 1 && (
          <button
            onClick={previous}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white opacity-0 transition-opacity duration-300 hover:bg-black/80 group-hover:opacity-100"
          >
            <ChevronLeft size={18} />
          </button>
        )}

        {/* Bouton suivant */}
        {images.length > 1 && (
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white opacity-0 transition-opacity duration-300 hover:bg-black/80 group-hover:opacity-100"
          >
            <ChevronRight size={18} />
          </button>
        )}

        {/* Indicateurs */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full transition-all ${
                  current === index
                    ? "w-5 bg-white"
                    : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modale */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
          onClick={() => setIsOpen(false)}
        >
          {/* Fermer */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute right-6 top-6 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
          >
            <X size={24} />
          </button>

          {/* Précédent */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                previous();
              }}
              className="absolute left-6 rounded-full bg-black/60 p-3 text-white hover:bg-black/80"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* Image */}
          <img
            src={images[current]}
            alt={`Capture ${current + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[70vh] max-w-[70vw] rounded-lg shadow-2xl border border-white/20"
          />

          {/* Suivant */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-6 rounded-full bg-black/60 p-3 text-white hover:bg-black/80"
            >
              <ChevronRight size={28} />
            </button>
          )}

          {/* Compteur */}
          {images.length > 1 && (
            <div className="absolute bottom-8 rounded-full bg-black/60 px-4 py-2 text-sm text-white">
              {current + 1} / {images.length}
            </div>
          )}
        </div>
      )}
    </>
  );
};