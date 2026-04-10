"use client";

import React, { useRef, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Motion values for positions
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for translation
  const springConfig = { damping: 20, stiffness: 150, mass: 0.2 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      
      const { clientX, clientY } = e;
      const { left, top, width, height } = ref.current.getBoundingClientRect();
      
      // Calculate center of element
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      
      // Relative distance from center to mouse
      const distanceX = clientX - centerX;
      const distanceY = clientY - centerY;
      
      // Absolute distance
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
      
      // 80px activation radius
      if (distance < 80) {
        // Linear mapping but clamped
        // Max displacement 12px
        const moveX = (distanceX / 80) * 12;
        const moveY = (distanceY / 80) * 12;
        
        x.set(moveX);
        y.set(moveY);
      } else {
        // Reset to original position if mouse is outside radius
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y]);

  return (
    <motion.div 
      ref={ref} 
      style={{ x: springX, y: springY }}
      className="inline-block" // Ensure it doesn't break button layout
    >
      {children}
    </motion.div>
  );
}
