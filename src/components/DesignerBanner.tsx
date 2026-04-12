"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const ROLES = [
  "UI/UX Designer",
  "User Researcher",
  "Accessibility Advocate",
  "Tamil-first Designer",
];

const SKILLS = [
  "Figma", "User Interviews", "Wireframing", "Usability Testing", "Prototyping",
  "Tamil Localisation", "Accessibility", "Information Architecture", 
  "Heuristic Evaluation", "Emotional Design", "Figma Components", "Design Systems"
];

const SLOGAN_LINES = [
  "Research-driven.",
  "Accessible by default.",
  "Human-centred always."
];

export default function DesignerBanner() {
  const [roleIndex, setRoleIndex] = useState(0);
  const { scrollY } = useScroll();

  // Scroll parallax for blobs
  const blob1Y = useTransform(scrollY, [0, 1000], [0, -300]); // Parallax up 0.3x
  const blob2Y = useTransform(scrollY, [0, 1000], [0, 200]);  // Parallax down 0.2x

  // Cycle roles every 2.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[clamp(280px,40vw,480px)] overflow-hidden border-y border-border bg-background">
      
      {/* BACKGROUND LAYERS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Navy Blob (Top-Right) */}
        <motion.div 
          style={{ y: blob1Y }}
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full blur-3xl opacity-70"
        >
          <div className="w-full h-full rounded-full" style={{ background: 'radial-gradient(circle, var(--blob1) 0%, transparent 70%)' }} />
        </motion.div>

        {/* Teal Blob (Bottom-Left) - Reduced opacity & shifted further left for better text visibility */}
        <motion.div 
          style={{ y: blob2Y }}
          className="absolute -bottom-24 -left-60 w-[400px] h-[400px] rounded-full blur-3xl opacity-15"
        >
          <div className="w-full h-full rounded-full" style={{ background: 'radial-gradient(circle, var(--blob2) 0%, transparent 70%)' }} />
        </motion.div>

        {/* SVG Grain Texture Filter */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="w-full h-full">
            <filter id="noiseFilter">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
          </svg>
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="relative h-full z-10 grid md:grid-cols-[1.4fr_1fr] px-[clamp(20px,5vw,72px)] items-center">
        
        {/* LEFT COLUMN */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6 md:gap-8">
          
          {/* Role Badge */}
          <div className="flex items-center gap-2 px-4 py-1.5 bg-ink text-surface text-[12px] font-medium rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ADE80] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4ADE80]" />
            </span>
            <div className="relative h-4 overflow-hidden w-40 md:w-36 text-center md:text-left">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Slogan Text */}
          <div className="flex flex-col gap-1">
            {SLOGAN_LINES.map((line, idx) => (
              <motion.h2 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(32px,6vw,72px)] font-serif text-ink font-normal leading-[1.0] tracking-[-0.02em]"
              >
                {line}
              </motion.h2>
            ))}
          </div>

          {/* Skills Ticker */}
          <div className="relative w-full md:w-[130%] mt-4 overflow-hidden mask-fade-edges">
            <motion.div 
              className="flex gap-3 py-1 pl-20 md:pl-32"
              initial={{ x: 0 }}
              animate={{ x: "-50%" }}
              transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
            >
              {[...SKILLS, ...SKILLS].map((skill, idx) => (
                <span 
                  key={idx} 
                  className="whitespace-nowrap px-3.5 py-1.5 bg-surface border border-border rounded-full text-[12px] font-medium text-ink-secondary hover:text-ink hover:border-ink transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* RIGHT COLUMN (Decorative mockups - Desktop only) */}
        <div className="hidden md:flex justify-end pr-8">
          <motion.div 
             initial={{ scale: 0.9, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ delay: 0.4, duration: 0.8 }}
             className="grid grid-cols-2 lg:grid-cols-3 gap-3 hover:rotate-[-1deg] transition-transform duration-500 origin-bottom"
          >
            {[
              "linear-gradient(160deg, #E8EBF7, #C5CAE9)", // navy 
              "linear-gradient(160deg, #E8F5E9, #C8E6C9)", // green
              "linear-gradient(160deg, #E0F2F1, #B2DFDB)", // teal
              "linear-gradient(160deg, #F0F2FF, #D1D9FF)", // lighter navy
              "linear-gradient(160deg, #F1FBF2, #DBF6DD)", // lighter green
              "linear-gradient(160deg, #EFFAF9, #D9F1EF)"  // lighter teal
            ].map((gradient, idx) => (
              <div 
                key={idx} 
                className="w-[80px] h-[140px] rounded-[12px] border border-border shadow-sm flex flex-col gap-2 p-1.5 bg-surface relative overflow-hidden"
              >
                {/* Notch hint */}
                <div className="w-5 h-1 bg-border/20 rounded-full mx-auto" />
                {/* Content mockup */}
                <div className="flex-1 rounded-lg w-full" style={{ background: gradient }} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .mask-fade-edges {
          mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
        }
      `}</style>
    </div>
  );
}
