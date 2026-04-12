"use client";

import { cn } from "@/lib/utils";
// Using native <img> for reliable local asset loading
import { ReactNode } from "react";
import { useZoom } from "@/components/providers/ZoomProvider";
import { Maximize2 } from "lucide-react";

interface FrameProps {
  src?: string;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: ReactNode;
  allImages?: { src: string; name: string }[];
}

export function PhoneFrame({ src, label, className, style, allImages = [] }: FrameProps) {
  const { openZoom } = useZoom();

  const handleZoom = () => {
    if (src) {
      const fullList = allImages.length > 0 ? allImages : [{ src, name: label || "App Screen" }];
      openZoom(src, label || "App Screen", fullList);
    }
  };

  const safeSrc = src && src.trim() !== "" ? encodeURI(src) : undefined;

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
          src && "cursor-zoom-in"
        )}
        onClick={handleZoom}
      >
        {safeSrc ? (
          <>
            <div className="relative w-full h-full">
              <img
                src={safeSrc}
                alt={label || "App screen"}
                loading="eager"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Zoom Icon Overlay */}
            <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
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

export function WideFrame({ src, label, className, style, allImages = [] }: FrameProps) {
  const { openZoom } = useZoom();

  const handleZoom = () => {
    if (src) {
      const fullList = allImages.length > 0 ? allImages : [{ src, name: label || "Presentation" }];
      openZoom(src, label || "Presentation", fullList);
    }
  };

  const safeSrc = src && src.trim() !== "" ? encodeURI(src) : undefined;

  return (
    <div 
      className={cn(
        "relative w-full aspect-[21/9] bg-surface rounded-[2rem] overflow-hidden border border-border shadow-sm group",
        src && "cursor-zoom-in",
        className
      )}
      style={style}
      onClick={handleZoom}
    >
      {safeSrc ? (
        <>
            <div className="relative w-full h-full">
              <img
                src={safeSrc}
                alt={label || "Presentation image"}
                loading="eager"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
          {/* Zoom Icon Overlay */}
          <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
            <Maximize2 className="w-10 h-10 text-white/70 scale-90 group-hover:scale-110 transition-transform duration-300" />
          </div>
        </>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-background p-12 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-ink-tertiary font-bold mb-3 opacity-30">Case Study Visual</span>
          <p className="max-w-xs text-sm text-ink-secondary leading-relaxed opacity-40 italic">{label || "Add your image to public/images/"}</p>
        </div>
      )}
    </div>
  );
}
