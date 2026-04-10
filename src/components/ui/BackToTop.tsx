"use client";

import { motion, useScroll, useAnimationControls } from "framer-motion";
import { useEffect, useState } from "react";

export function BackToTop() {
  const { scrollY } = useScroll();
  const controls = useAnimationControls();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      if (latest > 400 && !isVisible) {
        setIsVisible(true);
        controls.start("visible");
      } else if (latest <= 400 && isVisible) {
        setIsVisible(false);
        controls.start("hidden");
      }
    });
  }, [scrollY, isVisible, controls]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 20, pointerEvents: "none" },
        visible: { opacity: 1, y: 0, pointerEvents: "auto" }
      }}
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-ink text-surface flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform z-40 border border-border"
      aria-label="Back to top"
    >
      <span className="text-xl leading-none -mt-1">↑</span>
    </motion.button>
  );
}
