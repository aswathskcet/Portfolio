"use client";

import React from "react";
import { motion } from "framer-motion";

const PROCESS_ITEMS = [
  { text: "Research", type: "step" },
  { text: "→", type: "arrow" },
  { text: "Define", type: "step" },
  { text: "→", type: "arrow" },
  { text: "Ideate", type: "step" },
  { text: "→", type: "arrow" },
  { text: "Wireframe", type: "step" },
  { text: "→", type: "arrow" },
  { text: "Prototype", type: "step" },
  { text: "→", type: "arrow" },
  { text: "Test", type: "step" },
  { text: "→", type: "arrow" },
  { text: "Iterate", type: "step" },
  { text: "→", type: "arrow" },
];

export default function ProcessMarquee() {
  // Duplicate content to allow seamless looping (from 0 to -50%)
  const fullContent = [...PROCESS_ITEMS, ...PROCESS_ITEMS, ...PROCESS_ITEMS, ...PROCESS_ITEMS];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="relative w-full h-12 overflow-hidden border-y border-white/[0.05]"
      style={{ backgroundColor: 'var(--marquee-bg)' }}
    >
      {/* FIXED LABEL */}
      <div className="absolute left-6 top-0 bottom-0 flex items-center z-20 pointer-events-none">
        <span className="text-[10px] font-semibold tracking-[0.15em] uppercase" style={{ color: 'var(--marquee-text)' }}>
          UX Process
        </span>
      </div>

      {/* LEFT FADE EDGE */}
      <div 
        className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none" 
        style={{ background: 'linear-gradient(to right, var(--marquee-bg), transparent)' }} 
      />
      
      {/* MARQUEE WRAPPER */}
      <div className="flex items-center h-full group">
        <div className="flex items-center gap-12 animate-marquee-process whitespace-nowrap group-hover:[animation-play-state:paused] pointer-events-none px-12">
          {fullContent.map((item, idx) => (
            <span
              key={idx}
              className="text-[11px] font-medium uppercase tracking-[0.12em] select-none"
              style={{ color: item.type === "step" ? 'rgba(255, 255, 255, 0.4)' : 'var(--marquee-text)' }}
            >
              {item.text}
            </span>
          ))}
          {/* Repeat content for seamless loop */}
          {fullContent.map((item, idx) => (
            <span
              key={`repeat-${idx}`}
              className="text-[11px] font-medium uppercase tracking-[0.12em] select-none"
              style={{ color: item.type === "step" ? 'rgba(255, 255, 255, 0.4)' : 'var(--marquee-text)' }}
            >
              {item.text}
            </span>
          ))}
        </div>
      </div>

      {/* RIGHT FADE EDGE */}
      <div 
        className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none" 
        style={{ background: 'linear-gradient(to l, var(--marquee-bg), transparent)' }} 
      />

      <style jsx global>{`
        @keyframes marquee-process {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee-process {
          animation: marquee-process 20s linear infinite;
        }
      `}</style>
    </motion.div>
  );
}
