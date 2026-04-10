"use client";

import { useEffect, useState } from "react";

const KONAMI_CODE = [
  "ArrowUp", "ArrowUp", 
  "ArrowDown", "ArrowDown", 
  "ArrowLeft", "ArrowRight", 
  "ArrowLeft", "ArrowRight", 
  "b", "a"
];

export function useKonamiCode(callback: () => void) {
  const [input, setInput] = useState<string[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const newInput = [...input, e.key];
      
      // Keep only the last N characters where N is the length of the code
      if (newInput.length > KONAMI_CODE.length) {
        newInput.shift();
      }

      setInput(newInput);

      // Check if code matches
      if (newInput.length === KONAMI_CODE.length && 
          newInput.every((key, index) => key.toLowerCase() === KONAMI_CODE[index].toLowerCase())) {
        callback();
        setInput([]); // Reset after successful trigger
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [input, callback]);
}
