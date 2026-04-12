"use client";

import { AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {children}
    </AnimatePresence>
  );
}
