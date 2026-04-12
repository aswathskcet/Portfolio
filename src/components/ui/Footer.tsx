"use client";

import Link from "next/link";
import { Mail, Phone, ExternalLink } from "lucide-react";
import { SITE_META } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="w-full bg-[#0F0F0E] text-white pt-[112px] pb-8 px-6 md:px-12 lg:px-24 mt-32 relative z-[100]">
      {/* Top Section - 3 columns */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[40%_30%_30%] gap-12 lg:gap-24 mb-24">
        
        {/* Column 1: Brand & Tagline */}
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="font-serif italic text-[32px] leading-tight mb-2">Aswath K</h2>
            <p className="text-[14px] text-white/45 font-medium tracking-tight">UI/UX Designer · Coimbatore, India</p>
          </div>
          
          <p className="text-[13px] text-white/30 leading-relaxed max-w-[280px]">
            &quot;Designing for real people, real problems.&quot;
          </p>
          
          {/* Subtle Availability Badge */}
          <div className="flex items-center gap-2.5 mt-4 group">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/40 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white/80"></span>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/60 group-hover:text-white/80 transition-colors">
              Available for new opportunities
            </span>
          </div>
        </div>

        {/* Column 2: Pages Links */}
        <div className="flex flex-col gap-8">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">Pages</h3>
          <nav className="grid grid-cols-2 gap-x-8 gap-y-4">
            {[
              { label: "Home", path: "/" },
              { label: "Work", path: "/work" },
              { label: "About", path: "/about" },
              { label: "mParivahan", path: "/work/mparivahan" },
              { label: "Budget Flow", path: "/work/budget-flow" },
              { label: "Healthconnect", path: "/work/healthconnect" },
            ].map((link) => (
              <Link 
                key={link.path} 
                href={link.path}
                className="text-[13px] text-white/50 hover:text-white transition-colors flex items-center gap-2"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Column 3: Contact & Socials */}
        <div className="flex flex-col gap-8">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">Contact</h3>
          <div className="flex flex-col gap-5">
            <a 
              href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=new" 
              target="_blank" 
              rel="noreferrer" 
              className="text-[13px] text-white/50 hover:text-white transition-colors flex items-center gap-3 group"
            >
              <Mail className="w-3.5 h-3.5 text-white/30 group-hover:text-white transition-colors" />
              aswath2847@gmail.com
            </a>
            <a href="tel:+918523964648" className="text-[13px] text-white/50 hover:text-white transition-colors flex items-center gap-3 group">
              <Phone className="w-3.5 h-3.5 text-white/30 group-hover:text-white transition-colors" />
              +91 8523964648
            </a>
            <div className="flex flex-wrap gap-x-6 gap-y-4 mt-2">
              <a href="https://github.com/aswathskcet" target="_blank" rel="noreferrer" className="text-[13px] text-white/50 hover:text-white transition-colors flex items-center gap-2 group">
                <ExternalLink className="w-3.5 h-3.5 text-white/30 group-hover:text-white transition-colors" />
                GitHub
              </a>
              <a href={SITE_META.linkedin} target="_blank" rel="noreferrer" className="text-[13px] text-white/50 hover:text-white transition-colors flex items-center gap-2 group">
                <ExternalLink className="w-3.5 h-3.5 text-white/30 group-hover:text-white transition-colors" />
                LinkedIn
              </a>
              <a href="https://www.behance.net/aswathk3/projects" target="_blank" rel="noreferrer" className="text-[13px] text-white/50 hover:text-white transition-colors flex items-center gap-2 group">
                <ExternalLink className="w-3.5 h-3.5 text-white/30 group-hover:text-white transition-colors" />
                Behance
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1400px] mx-auto border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[11px] text-white/25 font-medium uppercase tracking-widest text-center md:text-left">
          © 2026 Aswath K. Designed & built with curiosity.
        </p>
        
        <div className="flex items-center gap-4">
          <p className="text-[11px] text-white/25 font-medium uppercase tracking-widest">
            Made in Coimbatore, Tamil Nadu
          </p>
          
          {/* Custom CSS Indian Flag */}
          <div className="relative w-[24px] h-[12px] flex flex-col shadow-[0_1px_4px_rgba(0,0,0,0.2)]">
            <div className="h-1/3 w-full bg-[#FF9933]" />
            <div className="h-1/3 w-full bg-[#FFFFFF] flex items-center justify-center">
               <div className="w-1 h-1 rounded-full bg-[#000080]" />
            </div>
            <div className="h-1/3 w-full bg-[#138808]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
