"use client";

import { Clock, Calendar } from "lucide-react";

interface ReadingTimeBadgeProps {
  time?: string;
  date?: string;
}

export function ReadingTimeBadge({ 
  time = "8 min read", 
  date = "Updated March 2025" 
}: ReadingTimeBadgeProps) {
  return (
    <div className="flex flex-col gap-4 mt-8 pt-8 border-t border-border/60">
      <div className="flex items-center gap-6 text-[12px] font-medium text-ink-tertiary uppercase tracking-wider">
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5" />
          <span>{time}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5" />
          <span>{date}</span>
        </div>
      </div>
    </div>
  );
}
