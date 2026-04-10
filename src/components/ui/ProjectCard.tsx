"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ScreenInfo {
  label: string;
  id?: string;
  span?: number;
  src?: string;
}

export interface ProjectCardProps {
  projectId: string;
  index: number;
  title: string;
  description: string;
  href: string;
  colorName: "navy" | "green" | "teal";
  tags: string[];
  process: string[];
  screensRow1: ScreenInfo[];
  screensRow2?: ScreenInfo[];
  meta: string;
}

const colorThemes = {
  navy: { bg: "bg-[#1A237E]", text: "text-[#1A237E]" },
  green: { bg: "bg-[#1B5E20]", text: "text-[#1B5E20]" },
  teal: { bg: "bg-[#00695C]", text: "text-[#00695C]" },
};

function ProjectScreen({ screen }: { screen: ScreenInfo }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.div 
      variants={{
        initial: { rotate: 0, scale: 1 },
        hover: { rotate: Math.random() > 0.5 ? -1.5 : 1.5, scale: 1.02 }
      }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={cn("flex flex-col gap-3", screen.span ? `col-span-${screen.span}` : "col-span-1")}
    >
      <div className={cn("w-full bg-surface border border-border rounded-xl shadow-sm overflow-hidden relative group/img", screen.span === 2 ? "aspect-[19/19]" : "aspect-[9/19]")}>
         {mounted && screen.src ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img 
              src={screen.src} 
              alt={screen.label} 
              className="w-full h-full object-cover object-top" 
            />
         ) : (
            <div className="w-full h-full opacity-40" style={{ backgroundColor: 'var(--placeholder)' }} />
         )}
      </div>
      <span className="text-[10px] text-center font-bold uppercase tracking-wider text-ink-tertiary">{screen.label}</span>
    </motion.div>
  );
}

export function ProjectCard({ 
  projectId,
  index, 
  title, 
  description, 
  href, 
  colorName, 
  tags, 
  process, 
  screensRow1, 
  meta 
}: ProjectCardProps) {
  return (
    <motion.div
      variants={{
        initial: { opacity: 0, y: 40 },
        animate: { opacity: 1, y: 0 },
      }}
      initial="initial"
      whileInView="animate"
      whileHover="hover"
      viewport={{ margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="group bg-surface rounded-[24px] border border-border overflow-hidden relative shadow-sm hover:shadow-[0_24px_80px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-700 flex flex-col w-full"
    >
      {/* 1. Top colored accent border (3px) */}
      <motion.div 
        variants={{
          initial: { scaleX: 0 },
          hover: { scaleX: 1 }
        }}
        className={cn("h-[3px] w-full origin-left z-20", colorThemes[colorName].bg)}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
      
      {/* 2. Header row */}
      <div className="p-8 pb-6 flex justify-between items-start relative">
        <div className="flex flex-col z-10 max-w-3xl">
          <span className="text-xs font-semibold text-ink-secondary tracking-widest uppercase mb-4">
            0{index + 1}
          </span>
          <h3 className="text-4xl font-serif text-ink mb-3">{title}</h3>
          <p className="text-[14px] text-ink-secondary mb-6">{description}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <span key={i} className="px-3 py-1 bg-background rounded-full text-xs font-medium text-ink-secondary border border-border">
                {tag}
              </span>
            ))}
          </div>
        </div>
        {/* Right big faded number */}
        <motion.div 
          variants={{
            initial: { rotate: 0, opacity: 0.08, scale: 1 },
            hover: { rotate: 5, opacity: 0.15, scale: 1.05 }
          }}
          transition={{ duration: 0.4 }}
          className={cn("absolute right-8 top-4 text-[120px] font-serif leading-none select-none tracking-tighter", colorThemes[colorName].text)}
        >
          0{index + 1}
        </motion.div>
      </div>

      {/* 3. Screens area */}
      <div 
        className="bg-background border-y border-border p-8 flex flex-col gap-6 w-full cursor-none"
        data-cursor="view"
      >
        <div className="grid grid-cols-4 gap-6 w-full">
          {screensRow1.map((screen, i) => (
            <ProjectScreen key={i} screen={screen} />
          ))}
        </div>
      </div>

      {/* 4. Process strip */}
      <div className="flex border-b border-border text-[11px] uppercase tracking-wider font-semibold text-ink overflow-x-auto hide-scrollbar bg-surface/50">
        {process.map((step, i) => (
          <div key={i} className="flex-1 min-w-[120px] py-4 px-4 text-center border-r border-border last:border-r-0 flex flex-col items-center justify-center gap-1">
            <span className="text-accent/60 text-[9px] font-bold">Step {i + 1}</span>
            <span className="whitespace-nowrap">{step}</span>
          </div>
        ))}
      </div>

      {/* 5. Footer row */}
      <div className="flex items-center justify-between p-6 bg-surface">
        <p className="text-sm font-medium text-ink-secondary">{meta}</p>
        <Link 
          href={href} 
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-ink text-surface text-sm font-medium rounded-full hover:bg-ink/90 transition-all active:scale-95 group/link"
        >
          Read Case Study
          <motion.div
            variants={{
              initial: { x: 0 },
              hover: { x: 4 }
            }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        </Link>
      </div>
    </motion.div>
  );
}
