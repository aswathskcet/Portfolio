"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Upload, X, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useZoom } from "@/components/providers/ZoomProvider";

interface UploadableFrameProps {
  screenName: string;
  aspectRatio: "phone" | "wide" | "square";
  accentColor?: string;
  className?: string;
  // Optional: all images for cycling in zoom modal
  allImages?: { src: string; name: string }[];
}

export default function UploadableFrame({
  screenName,
  aspectRatio,
  accentColor,
  className,
  allImages = [],
}: UploadableFrameProps) {
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { openZoom } = useZoom();

  // Slugify screenName for storage key
  const storageSlug = screenName.toLowerCase().replace(/[^a-z0-9]/g, "_");
  const storageKey = `portfolio_img_${storageSlug}`;

  // Restore from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setImage(saved);
    }
  }, [storageKey]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB limit of localStorage. Please use a smaller image.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        try {
          localStorage.setItem(storageKey, base64String);
          setImage(base64String);
        } catch (err) {
          alert("Storage limit reached. Please remove other images first.");
          console.error("Storage error:", err);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    localStorage.removeItem(storageKey);
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClick = () => {
    if (!image) {
      fileInputRef.current?.click();
    } else {
      // If image exists, open zoom modal
      // We pass the current image and the full list for navigation
      const fullList = allImages.length > 0 ? allImages : [{ src: image, name: screenName }];
      openZoom(image, screenName, fullList);
    }
  };

  // Aspect ratio mapping
  const ratioClasses = {
    phone: "aspect-[9/19]",
    wide: "aspect-[16/9]",
    square: "aspect-square",
  };

  // Border radius based on aspect
  const borderRadius = aspectRatio === "phone" ? "rounded-[14px]" : "rounded-[12px]";

  return (
    <div className={cn("group/frame relative w-full", className)}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* DEVICE WRAPPER (Visual hint for phone) */}
      <div
        className={cn(
          "relative overflow-hidden transition-all duration-300",
          borderRadius,
          aspectRatio === "phone" && "border border-[#E5E1D8] shadow-[0_2px_16px_rgba(0,0,0,0.06)]"
        )}
      >
        {/* Notch hint (only for phone) */}
        {aspectRatio === "phone" && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1.5 bg-border rounded-b-md z-10 opacity-40 group-hover/frame:opacity-60 transition-opacity" />
        )}

        <div
          onClick={handleClick}
          className={cn(
            "relative w-full cursor-pointer transition-all duration-200 overflow-hidden",
            ratioClasses[aspectRatio],
            !image ? "bg-[#F4F2EE]" : "bg-surface"
          )}
        >
          {!image ? (
            // PLACEHOLDER STATE
            <div
              className={cn(
                "w-full h-full flex flex-col items-center justify-center gap-2 px-4 transition-all duration-200 border-[1.5px] border-dashed border-[#D4D0C8] group-hover/frame:border-solid group-hover/frame:bg-[#EDEBE7]",
                borderRadius
              )}
              style={
                accentColor
                  ? {
                      borderColor: `${accentColor}66`, // 40% opacity in hex approx
                    }
                  : undefined
              }
            >
              <Upload className="w-5 h-5 text-ink-tertiary group-hover/frame:text-ink transition-colors" strokeWidth={1.5} />
              <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-ink-tertiary group-hover/frame:text-ink transition-colors text-center">
                {screenName}
              </span>
              <span className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 group-hover/frame:opacity-100 transition-opacity pointer-events-none">
                 <span className="text-[10px] font-bold text-ink-secondary bg-surface/80 px-2 py-1 rounded shadow-sm">Click to upload</span>
              </span>
            </div>
          ) : (
            // ACTIVE IMAGE STATE
            <div className="w-full h-full relative group/img">
              <Image
                src={image}
                alt={screenName}
                fill
                unoptimized
                className="object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.02]"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-ink/5 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                 <Maximize2 className="w-8 h-8 text-white/80 opacity-0 group-hover/img:opacity-100 transition-all duration-300 transform scale-75 group-hover/img:scale-100" />
              </div>
              
              {/* REMOVE BUTTON */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(e);
                }}
                className="absolute top-2 right-2 w-6 h-6 bg-surface/90 hover:bg-surface border border-border rounded-full flex items-center justify-center text-ink shadow-sm opacity-0 group-hover/img:opacity-100 transition-all duration-200 hover:scale-110 active:scale-95 z-20"
                title="Remove image"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


interface PhoneGridProps {
  screens: { name: string; aspectRatio: "phone" | "wide" | "square" }[];
  columns: 2 | 3 | 4;
}

export function PhoneGrid({ screens, columns }: PhoneGridProps) {
  const columnClasses = {
    2: "grid-cols-2",
    3: "grid-cols-2 md:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-4",
  };

  return (
    <div className={cn("grid gap-4 md:gap-8 w-full", columnClasses[columns])}>
      {screens.map((screen, idx) => (
        <UploadableFrame
          key={`${screen.name}-${idx}`}
          screenName={screen.name}
          aspectRatio={screen.aspectRatio}
        />
      ))}
    </div>
  );
}
