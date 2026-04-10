"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScreenInfo {
  id: string;
  label: string;
}

interface ProjectData {
  id: string;
  name: string;
  accent: string;
  screens: ScreenInfo[];
}

const PROJECTS: ProjectData[] = [
  {
    id: "mparivahan",
    name: "mParivahan",
    accent: "#1A237E",
    screens: [
      { id: "home_dashboard", label: "Home dashboard" },
      { id: "dl_card", label: "DL card" },
      { id: "tamil_home", label: "Tamil home" },
      { id: "rc_details", label: "RC details" },
      { id: "challans", label: "Challans" },
      { id: "before_after", label: "Before/After" },
    ],
  },
  {
    id: "budget-flow",
    name: "Budget Flow",
    accent: "#1B5E20",
    screens: [
      { id: "home_dashboard", label: "Home dashboard" },
      { id: "goal_detail", label: "Goal detail" },
      { id: "weekly_wrap", label: "Weekly wrap" },
      { id: "income_select", label: "Income select" },
      { id: "add_expense", label: "Add expense" },
      { id: "empty_state", label: "Empty state" },
      { id: "insights", label: "Insights" },
    ],
  },
  {
    id: "healthconnect",
    name: "Healthconnect",
    accent: "#00695C",
    screens: [
      { id: "home_screen", label: "Home screen" },
      { id: "search_results", label: "Search results" },
      { id: "doctor_profile_en", label: "Doc profile (EN)" },
      { id: "booking_confirmed_en", label: "Booking (EN)" },
      { id: "doctor_profile_tamil", label: "Doc profile (TA)" },
      { id: "booking_confirmed_tamil", label: "Booking (TA)" },
      { id: "live_status", label: "Live status" },
    ],
  },
];

export default function ImageManager() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* TRIGGER BUTTON (Desktop only) */}
      <div className="fixed bottom-6 right-6 z-50 hidden lg:block">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-ink text-surface text-[13px] font-medium rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            Manage images ↑
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[60]"
            />

            {/* PANEL */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 z-[70] bg-surface rounded-t-[2rem] border-t border-border shadow-[0_-12px_48px_rgba(0,0,0,0.15)] flex flex-col max-h-[85vh]"
            >
              {/* DRAG HANDLE */}
              <div className="flex justify-center pt-3 pb-1 cursor-ns-resize" onClick={() => setIsOpen(false)}>
                <div className="w-12 h-1.5 bg-[#D4D0C8] rounded-full" />
              </div>

              {/* HEADER */}
              <div className="px-8 py-4 flex items-center justify-between border-b border-border">
                <div>
                  <h2 className="text-xl font-serif text-ink tracking-tight">Upload your Figma screens</h2>
                  <p className="text-[12px] text-ink-tertiary mt-1">Export at 2x from Figma. All images are persisted in your local browser.</p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-3 hover:bg-background rounded-full transition-colors text-ink-secondary"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-8 py-8 scroll-smooth">
                {/* PROJECT ACCORDION/LIST */}
                <div className="flex flex-col gap-6">
                  {PROJECTS.map((project) => (
                    <div key={project.id} className="border-b border-border last:border-0 pb-8 last:pb-4">
                      <div className="flex items-center gap-3 mb-6">
                         <div className="w-1.5 h-6 rounded-full" style={{ backgroundColor: project.accent }} />
                         <h3 className="text-lg font-serif text-ink">{project.name}</h3>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-4">
                         {project.screens.map((screen) => (
                           <UploadSlot 
                             key={`${project.id}_${screen.id}`} 
                             projectId={project.id}
                             screenName={screen.id} 
                             label={screen.label} 
                             accentColor={project.accent} 
                           />
                         ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* BOTTOM ACTIONS */}
                <div className="mt-12 mb-8 flex justify-center">
                  <button
                     onClick={() => {
                       if (confirm("Are you sure? This will permanently clear ALL portfolio screenshots from your browser cache.")) {
                         Object.keys(localStorage).forEach(key => {
                           if (key.startsWith("portfolio_img_")) {
                             localStorage.removeItem(key);
                           }
                         });
                         window.location.reload();
                       }
                     }}
                     className="flex items-center gap-2 px-8 py-3 text-red-600 font-medium text-sm hover:bg-red-50 rounded-full transition-colors border border-red-100"
                  >
                    <Trash2 className="w-4 h-4" /> Clear All Images
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function UploadSlot({ projectId, screenName, label, accentColor }: { projectId: string; screenName: string; label: string; accentColor: string }) {
  const [image, setImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const storageKey = `portfolio_img_${projectId}_${screenName.toLowerCase().replace(/[^a-z0-9]/g, "_")}`;

  useEffect(() => {
    setImage(localStorage.getItem(storageKey));
    // Support cross-tab syncing or updates from case study pages
    const handleStorage = () => setImage(localStorage.getItem(storageKey));
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [storageKey]);

  const processFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      alert("Large file! Try to keep images under 5MB for storage limit.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      try {
        localStorage.setItem(storageKey, dataUrl);
        setImage(dataUrl);
        // Trigger a storage event manually for current window
        window.dispatchEvent(new Event("storage"));
      } catch (err) {
        console.error("Storage error:", err);
        alert("Local storage is full! Please use 'Clear All Images' to free up space before uploading more screens.");
      }
    };
    reader.readAsDataURL(file);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      processFile(file);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          "relative w-full aspect-[9/15.5] rounded-xl border-2 transition-all duration-200 cursor-pointer overflow-hidden flex flex-col items-center justify-center gap-1.5 p-2",
          isDragging ? "scale-[1.05] shadow-xl" : "shadow-sm",
          !image 
            ? "border-dashed border-border bg-[#F4F2EE] hover:bg-[#EDEBE7]" 
            : "border-solid border-transparent"
        )}
        style={isDragging || !image ? { borderColor: isDragging ? accentColor : undefined } : undefined}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          onChange={(e) => e.target.files?.[0] && processFile(e.target.files[0])}
          accept="image/*"
        />

        {image ? (
          <>
            <img src={image} className="absolute inset-0 w-full h-full object-cover object-top" />
            <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors flex items-center justify-center group">
               <Upload className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </>
        ) : (
          <>
            <Upload className="w-5 h-5 text-ink-tertiary" />
            <span className="text-[9px] text-ink-tertiary font-bold uppercase tracking-wider text-center leading-tight">Drop here</span>
          </>
        )}
      </div>
      <span className="text-[10px] text-ink-secondary font-medium tracking-tight whitespace-nowrap overflow-hidden text-ellipsis px-1">
        {label}
      </span>
    </div>
  );
}
