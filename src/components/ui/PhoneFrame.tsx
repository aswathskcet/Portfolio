"use client";

import { cn } from "@/lib/utils";
import { ReactNode, useState, useEffect } from "react";
import { useZoom } from "@/components/providers/ZoomProvider";
import { Maximize2 } from "lucide-react";

interface FrameProps {
  projectId?: string;
  screenId?: string;
  src?: string;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: ReactNode;
  allImages?: { src: string; name: string }[];
}

export function PhoneFrame({ projectId, screenId, src, label, className, style, allImages = [] }: FrameProps) {
  const { openZoom } = useZoom();
  const [overrideSrc, setOverrideSrc] = useState<string | null>(null);

  useEffect(() => {
    const updateImage = () => {
      if (projectId && screenId) {
        const storageKey = `portfolio_img_${projectId}_${screenId.toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
        const saved = localStorage.getItem(storageKey);
        if (saved) setOverrideSrc(saved);
        else setOverrideSrc(null);
      } else if (label) {
        const storageSlug = label.toLowerCase().replace(/[^a-z0-9]/g, "_");
        const storageKey = `portfolio_img_${storageSlug}`;
        const saved = localStorage.getItem(storageKey);
        if (saved) setOverrideSrc(saved);
        else setOverrideSrc(null);
      }
    };

    updateImage();

    window.addEventListener("storage", updateImage);
    return () => window.removeEventListener("storage", updateImage);
  }, [projectId, screenId, label]);

  const activeSrc = overrideSrc || src;

  const handleZoom = () => {
    if (activeSrc) {
      const fullList = allImages.length > 0 ? allImages : [{ src: activeSrc, name: label || "App Screen" }];
      openZoom(activeSrc, label || "App Screen", fullList);
    }
  };

  return (
    <div 
      className={cn(
        "relative mx-auto w-full max-w-[300px] aspect-[9/19.5] bg-ink rounded-[3rem] p-3 shadow-2xl overflow-hidden border-[6px] border-[#2A2A28]",
        className
      )}
      style={style}
    >
      {/* Notch / Speaker */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#2A2A28] rounded-b-2xl z-20 flex items-center justify-center">
        <div className="w-8 h-1 bg-white/10 rounded-full" />
      </div>

      {/* Screen Content */}
      <div 
        className={cn(
          "w-full h-full bg-surface rounded-[2rem] overflow-hidden relative group",
          activeSrc && "cursor-zoom-in"
        )}
        onClick={handleZoom}
      >
        {activeSrc ? (
          <>
            <img 
              src={activeSrc} 
              alt={label || "App screen"} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            {/* Zoom Icon Overlay */}
            <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <Maximize2 className="w-8 h-8 text-white/80 scale-75 group-hover:scale-100 transition-transform duration-300" />
            </div>
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-background p-6 text-center">
            <span className="text-[10px] uppercase tracking-widest text-ink-tertiary font-bold mb-2 opacity-[0.2]">Placeholder</span>
            <p className="text-xs text-ink-secondary leading-tight opacity-40">{label || "Screen screenshot"}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function WideFrame({ projectId, screenId, src, label, className, style, allImages = [] }: FrameProps) {
  const { openZoom } = useZoom();
  const [overrideSrc, setOverrideSrc] = useState<string | null>(null);

  useEffect(() => {
    const updateImage = () => {
      if (projectId && screenId) {
        const storageKey = `portfolio_img_${projectId}_${screenId.toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
        const saved = localStorage.getItem(storageKey);
        if (saved) setOverrideSrc(saved);
        else setOverrideSrc(null);
      } else if (label) {
        const storageSlug = label.toLowerCase().replace(/[^a-z0-9]/g, "_");
        const storageKey = `portfolio_img_${storageSlug}`;
        const saved = localStorage.getItem(storageKey);
        if (saved) setOverrideSrc(saved);
        else setOverrideSrc(null);
      }
    };

    updateImage();

    window.addEventListener("storage", updateImage);
    return () => window.removeEventListener("storage", updateImage);
  }, [projectId, screenId, label]);

  const activeSrc = overrideSrc || src;

  const handleZoom = () => {
    if (activeSrc) {
      const fullList = allImages.length > 0 ? allImages : [{ src: activeSrc, name: label || "Presentation" }];
      openZoom(activeSrc, label || "Presentation", fullList);
    }
  };

  return (
    <div 
      className={cn(
        "relative w-full aspect-[21/9] bg-surface rounded-[2rem] overflow-hidden border border-border shadow-sm group",
        activeSrc && "cursor-zoom-in",
        className
      )}
      style={style}
      onClick={handleZoom}
    >
      {activeSrc ? (
        <>
          <img 
            src={activeSrc} 
            alt={label || "Presentation image"} 
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700" 
          />
          {/* Zoom Icon Overlay */}
          <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Maximize2 className="w-10 h-10 text-white/70 scale-90 group-hover:scale-110 transition-transform duration-300" />
          </div>
        </>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-background p-12 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-ink-tertiary font-bold mb-3 opacity-30">Case Study Visual</span>
          <p className="max-w-xs text-sm text-ink-secondary leading-relaxed opacity-40 italic">{label || "Upload your high-fidelity presentation or before/after comparison here"}</p>
        </div>
      )}
    </div>
  );
}

