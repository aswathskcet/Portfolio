"use client";

import { useEffect } from "react";

interface Props {
  images?: (string | undefined)[];
}

export default function ImagePreloader({ images = [] }: Props) {
  useEffect(() => {
    const links: HTMLLinkElement[] = [];
    images.forEach((src) => {
      if (!src) return;
      const safe = encodeURI(src);
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = safe;
      document.head.appendChild(link);
      links.push(link);
    });
    return () => links.forEach((l) => l.parentNode?.removeChild(l));
  }, [images]);

  return null;
}
