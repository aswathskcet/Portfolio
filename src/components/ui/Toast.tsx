"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface ToastProps {
  message: string;
  isOpen: boolean;
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, isOpen, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose, duration]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: 100, opacity: 0, x: "-50%" }}
          animate={{ y: 0, opacity: 1, x: "-50%" }}
          exit={{ y: 100, opacity: 0, x: "-50%" }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="fixed bottom-12 left-1/2 z-[1000] px-6 py-3 bg-[#1A1916] text-white border border-border rounded-full shadow-2xl flex items-center gap-3 whitespace-nowrap overflow-hidden min-w-[300px] justify-center"
        >
          <span className="text-[14px] font-medium tracking-tight">
            {message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
