"use client";

import { cn } from "@/lib/utils";

interface SectionDividerProps {
  className?: string;
}

export function SectionDivider({ className }: SectionDividerProps) {
  return (
    <div className={cn("relative w-full h-10 my-16 flex items-center justify-center", className)}>
      {/* Horizontal Line */}
      <div className="absolute w-full h-[1px] bg-border/40" />
      
      {/* Diamond Shape */}
      <div className="relative w-2.5 h-2.5 rotate-45 border border-[#D4D0C8] bg-background box-content z-10" />
    </div>
  );
}
