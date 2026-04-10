"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Section {
  id: string;
  label: string;
}

interface StickySectionLabelProps {
  sections: Section[];
}

export function StickySectionLabel({ sections }: StickySectionLabelProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      rootMargin: "-20% 0px -70% 0px",
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [sections]);

  const activeLabel = sections.find((s) => s.id === activeSection)?.label;

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 pointer-events-none hidden xl:block">
      <AnimatePresence mode="wait">
        {activeLabel && (
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3 }}
            className="flex items-center -rotate-90 origin-left"
          >
            <span className="text-[10px] uppercase font-semibold tracking-[0.25em] text-ink-tertiary whitespace-nowrap">
              {activeLabel}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
