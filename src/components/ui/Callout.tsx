"use client";

import { Info, MessageSquareQuote, AlertTriangle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutVariant = "insight" | "quote" | "warning" | "success";

interface CalloutProps {
  variant: CalloutVariant;
  label?: string;
  children: React.ReactNode;
}

const variantConfig = {
  insight: {
    icon: Info,
    borderColor: "border-[#0097A7]",
    bgColor: "bg-[#E0F7FA]/30",
    textColor: "text-[#0097A7]",
    defaultLabel: "KEY INSIGHT",
  },
  quote: {
    icon: MessageSquareQuote,
    borderColor: "border-[#C84B2F]",
    bgColor: "bg-[#FBE9E7]/30",
    textColor: "text-[#C84B2F]",
    defaultLabel: "USER QUOTE",
  },
  warning: {
    icon: AlertTriangle,
    borderColor: "border-[#FFA000]",
    bgColor: "bg-[#FFF8E1]/30",
    textColor: "text-[#E65100]",
    defaultLabel: "DESIGN CHALLENGE",
  },
  success: {
    icon: CheckCircle2,
    borderColor: "border-[#388E3C]",
    bgColor: "bg-[#E8F5E9]/30",
    textColor: "text-[#2E7D32]",
    defaultLabel: "TESTING RESULT",
  },
};

export function Callout({ variant, label, children }: CalloutProps) {
  const config = variantConfig[variant];
  const Icon = config.icon;

  return (
    <div className={cn(
      "relative my-8 p-6 md:p-8 rounded-r-2xl border-l-[4px] shadow-sm",
      config.borderColor,
      config.bgColor
    )}>
      <div className="flex items-center gap-2 mb-4">
        <Icon className={cn("w-4 h-4", config.textColor)} />
        <span className={cn("text-[11px] font-bold uppercase tracking-[0.14em]", config.textColor)}>
          {label || config.defaultLabel}
        </span>
      </div>
      <div className={cn(
        "text-ink leading-relaxed",
        variant === "quote" ? "font-serif italic text-xl md:text-2xl" : "text-[15px] md:text-[16px]"
      )}>
        {children}
      </div>
    </div>
  );
}
