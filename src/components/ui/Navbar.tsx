"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { SITE_META } from "@/data/portfolio";

const navItems = [
  { path: "/#work", label: "Work" },
  { path: "/about", label: "About" },
];

import { Magnetic } from "@/components/ui/Magnetic";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 lg:px-24 backdrop-blur-md bg-background/92 border-b border-border transition-colors duration-300"
    >
      <Link href="/" className="font-serif italic text-3xl font-medium text-ink tracking-tight hover:text-accent transition-colors nav-link">
        Aswath K
      </Link>
      
      <div className="flex items-center gap-4 md:gap-6">
        <nav className="hidden md:flex items-center gap-1 bg-surface py-1.5 px-2 rounded-full border border-border shadow-sm">
          {navItems.map((item) => {
            const isActive = pathname === item.path || (item.path !== "/" && pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                href={item.path}
                className={cn(
                  "relative px-5 py-2 text-sm font-medium transition-colors rounded-full",
                  isActive ? "text-white" : "text-ink-secondary hover:text-ink nav-link"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-bg"
                    className="absolute inset-0 bg-ink rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        
        <ThemeToggle />
        
        <Magnetic>
          <a 
            href={`mailto:${SITE_META.email}`}
            className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-surface bg-ink rounded-full hover:bg-ink/90 transition-transform active:scale-95"
          >
            Hire me
          </a>
        </Magnetic>
      </div>
    </motion.header>
  );
}
