"use client";

import React, { useLayoutEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState<"default" | "hover" | "view">("default");
  const [isDesktop, setIsDesktop] = useState(typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 20, stiffness: 200 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useLayoutEffect(() => {
    setMounted(true);
    setIsDesktop(window.matchMedia("(pointer: fine)").matches);

    const moveMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Look for data-cursor="view" on the element itself or its parents
      const isView = target.closest('[data-cursor="view"]');
      const isLink = target.closest("a, button, [role='button'], .cursor-hover");
      
      if (isView) {
        setCursorType("view");
      } else if (isLink) {
        setCursorType("hover");
      } else {
        setCursorType("default");
      }
    };

    window.addEventListener("mousemove", moveMouse);
    window.addEventListener("mouseover", handleHover);

    return () => {
      window.removeEventListener("mousemove", moveMouse);
      window.removeEventListener("mouseover", handleHover);
    };
  }, [mouseX, mouseY]);

  if (!mounted || !isDesktop) return null;

  return (
    <>
      {/* 1. SMALL DOT */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full z-[9999] pointer-events-none"
        style={{ 
          x: mouseX, 
          y: mouseY, 
          translateX: "-50%", 
          translateY: "-50%",
          backgroundColor: 'var(--accent)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s'
        }}
        animate={{
          scale: cursorType === "default" ? 1 : 0,
          opacity: cursorType === "default" ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
      />

      {/* 2. FOLLOWER RING */}
      <motion.div
        className="fixed top-0 left-0 rounded-full z-[9998] pointer-events-none flex items-center justify-center border"
        style={{ 
          x: ringX, 
          y: ringY, 
          translateX: "-50%", 
          translateY: "-50%",
          borderColor: 'var(--accent)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s'
        }}
        animate={{
          width: cursorType === "view" ? 64 : cursorType === "hover" ? 80 : 32,
          height: cursorType === "view" ? 64 : cursorType === "hover" ? 80 : 32,
          backgroundColor: cursorType === "view" ? "var(--marquee-bg)" : "transparent",
          opacity: cursorType === "view" ? 1 : cursorType === "hover" ? 0.8 : 0.4,
          mixBlendMode: cursorType === "hover" ? "difference" : "normal",
        }}
        transition={{ type: "spring", damping: 30, stiffness: 250, mass: 0.5 }}
      >
        {cursorType === "view" && (
          <motion.span 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] text-white font-medium uppercase tracking-widest"
          >
            View
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
