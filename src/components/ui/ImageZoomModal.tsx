"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useCallback } from "react";
// Use native <img> to avoid Next/Image issues for modal zoom

interface ImageInfo {
  src: string;
  name: string;
}

interface ImageZoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  image: string | null;
  name: string;
  allImages: ImageInfo[];
  onNavigate: (src: string, name: string) => void;
}

export function ImageZoomModal({ 
  isOpen, 
  onClose, 
  image, 
  name, 
  allImages, 
  onNavigate 
}: ImageZoomModalProps) {
  const safeAll = allImages.map((a) => ({ ...a, src: a.src && a.src.trim() !== "" ? encodeURI(a.src) : a.src }));
  const safeImage = image && image.trim() !== "" ? encodeURI(image) : null;
  const currentIndex = safeAll.findIndex(img => img.src === safeImage);

  const navigate = useCallback((direction: number) => {
    const nextIndex = (currentIndex + direction + safeAll.length) % safeAll.length;
    onNavigate(safeAll[nextIndex].src || "", safeAll[nextIndex].name);
  }, [currentIndex, safeAll, onNavigate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") navigate(1);
      if (e.key === "ArrowLeft") navigate(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, navigate]);

  return (
    <AnimatePresence>
      {isOpen && image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-12"
          onClick={onClose}
        >
          {/* Close button */}
          <button 
            className="absolute top-6 right-6 w-10 h-10 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full flex items-center justify-center text-white z-10 transition-colors"
            onClick={(e) => { e.stopPropagation(); onClose(); }}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation Arrows */}
          {allImages.length > 1 && (
            <>
              <button 
                className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/5 hover:bg-white/15 border border-white/10 rounded-full flex items-center justify-center text-white z-10 transition-colors hidden md:flex"
                onClick={(e) => { e.stopPropagation(); navigate(-1); }}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/5 hover:bg-white/15 border border-white/10 rounded-full flex items-center justify-center text-white z-10 transition-colors hidden md:flex"
                onClick={(e) => { e.stopPropagation(); navigate(1); }}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Image Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative max-w-full max-h-full flex flex-col items-center gap-6"
            onClick={(e) => e.stopPropagation()}
          >
              <div className="relative max-w-full max-h-[85vh] w-auto">
                {safeImage ? (
                  <img
                    src={safeImage}
                    alt={name}
                    className="object-contain shadow-2xl rounded-sm max-h-[85vh]"
                  />
                ) : null}
              </div>
            <div className="text-white text-center">
              <span className="text-[13px] font-medium tracking-wide uppercase opacity-80">{name}</span>
              {allImages.length > 1 && (
                <p className="text-[10px] opacity-40 mt-1 uppercase tracking-widest">{currentIndex + 1} / {allImages.length}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
