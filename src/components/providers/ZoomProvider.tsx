"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { ImageZoomModal } from "@/components/ui/ImageZoomModal";

interface ZoomContextType {
  openZoom: (image: string, name: string, allImages: { src: string; name: string }[]) => void;
  closeZoom: () => void;
}

const ZoomContext = createContext<ZoomContextType | null>(null);

export function ZoomProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [currentName, setCurrentName] = useState("");
  const [allImages, setAllImages] = useState<{ src: string; name: string }[]>([]);

  const openZoom = useCallback((image: string, name: string, allImages: { src: string; name: string }[]) => {
    setCurrentImage(image);
    setCurrentName(name);
    setAllImages(allImages);
    setIsOpen(true);
  }, []);

  const closeZoom = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <ZoomContext.Provider value={{ openZoom, closeZoom }}>
      {children}
      <ImageZoomModal 
        isOpen={isOpen} 
        onClose={closeZoom} 
        image={currentImage} 
        name={currentName} 
        allImages={allImages}
        onNavigate={(img: string, name: string) => {
          setCurrentImage(img);
          setCurrentName(name);
        }}
      />
    </ZoomContext.Provider>
  );
}

export const useZoom = () => {
  const context = useContext(ZoomContext);
  if (!context) throw new Error("useZoom must be used within a ZoomProvider");
  return context;
};
