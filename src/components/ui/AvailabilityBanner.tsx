"use client";

export function AvailabilityBanner() {
  return (
    <section className="relative w-full h-[56px] overflow-hidden flex items-center justify-center">
      {/* Repeating Stripe Background */}
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{
          background: `repeating-linear-gradient(
            45deg,
            #1A237E 0px,
            #1A237E 10px,
            #1B5E20 10px,
            #1B5E20 20px,
            #00695C 20px,
            #00695C 30px
          )`
        }}
      />

      <div className="relative z-10 flex items-center gap-4 px-6">
        {/* Pulsing Green Dot */}
        <div className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4CAF50] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4CAF50] shadow-[0_0_0_4px_rgba(76,175,80,0.2)]"></span>
        </div>

        <p className="text-[13px] font-medium text-ink tracking-tight">
          Available for internships and junior UX roles <span className="mx-1 font-bold">·</span> Graduating 2026
        </p>

        <a 
          href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=new"
          className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold text-surface bg-ink rounded-full transition-transform active:scale-95 shadow-lg hover:shadow-ink/20"
        >
          Hire me
        </a>
      </div>
    </section>
  );
}
