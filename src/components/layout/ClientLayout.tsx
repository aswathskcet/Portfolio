"use client";

import { useState } from "react";
import { ZoomProvider } from "@/components/providers/ZoomProvider";
import { useKonamiCode } from "@/hooks/useKonamiCode";
import { Toast } from "@/components/ui/Toast";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
import ImageManager from "@/components/ImageManager";
import CustomCursor from "@/components/ui/CustomCursor";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  useKonamiCode(() => setShowEasterEgg(true));

  return (
    <ZoomProvider>
      <ScrollProgress />
      <Navbar />
      <main className="flex-grow pt-28 px-6 md:px-12 lg:px-24 mx-auto max-w-[1400px] w-full relative">
        {children}
      </main>
      <BackToTop />
      <Footer />
      <ImageManager />
      <CustomCursor />
      
      <Toast 
        message="You found the Easter egg! Aswath K appreciates curious people 🎉" 
        isOpen={showEasterEgg} 
        onClose={() => setShowEasterEgg(false)} 
      />
    </ZoomProvider>
  );
}
