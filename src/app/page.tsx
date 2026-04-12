"use client";

import { PageTransition } from "@/components/ui/PageTransition";
import { ProjectCard } from "@/components/ui/ProjectCard";
import DesignerBanner from "@/components/DesignerBanner";
import ProcessMarquee from "@/components/ProcessMarquee";
import { motion, Variants } from "framer-motion";
import { HOME_DATA, CASE_STUDIES, SITE_META } from "@/data/portfolio";
import { imageMap } from "@/imageMap";

const STAGGER_CHILD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

import { Magnetic } from "@/components/ui/Magnetic";
import { AvailabilityBanner } from "@/components/ui/AvailabilityBanner";

export default function Home() {
  // Inject `src` into case study screens using `imageMap` so ProjectCard gets images
  const studiesWithImages = CASE_STUDIES.map((study) => {
    const mapId = (id?: string) => {
      if (!id) return undefined;
      // common special cases
      const specials: Record<string, string> = {
        home_dashboard: "home",
        home_screen: "home",
        dl_card: "dlCard",
        tamil_home: "tamliHome",
        rc_details: "rcDetails",
        before_after: "beforeAfter",
        search_results: "searchResults",
        doctor_profile_en: "doctorProfileEn",
        booking_confirmed_en: "bookingConfirmedEn",
        doctor_profile_tamil: "doctorProfileTamil",
        booking_confirmed_tamil: "bookingConfirmedTamil",
        live_status: "liveStatus",
        goal_detail: "goalDetail",
        weekly_wrap: "weeklyWrap",
        income_select: "incomeSelect",
        add_expense: "addExpense",
        empty_state: "emptyState",
        insights: "insights",
      };

      if (specials[id]) return specials[id];

      // fallback: convert snake_case to camelCase
      return id.replace(/_([a-z])/g, (_, ch) => ch.toUpperCase());
    };

    const getSrc = (screenId?: string) => {
      const key = mapId(screenId);
      if (!key) return undefined;
      const studyKey = study.id.replace(/-([a-z])/g, (_: string, c: string) => c.toUpperCase());
      const val = (imageMap as Record<string, Record<string, string>>)[studyKey]?.[key];
      return val && val.length > 0 ? val : undefined;
    };

    return {
      ...study,
      screensRow1: study.screensRow1.map((s) => ({ ...s, src: getSrc(s.id) })),
      screensRow2: study.screensRow2 ? study.screensRow2.map((s) => ({ ...s, src: getSrc(s.id) })) : undefined,
    };
  });
  return (
    <PageTransition className="">
      <section className="min-h-[85vh] flex flex-col justify-center relative pt-12 pb-24">
        {/* Card Banner Container */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative -mx-4 md:-mx-8 lg:-mx-12 overflow-hidden border-y border-border shadow-md bg-surface/40 backdrop-blur-xl px-[clamp(20px,5vw,60px)] py-16 md:py-24"
        >
          {/* Internal Mesh Glow Decoration */}
          <div className="absolute inset-0 -z-10 pointer-events-none opacity-40">
            <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-[radial-gradient(circle,var(--blob1)_0%,transparent_70%)] blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-[radial-gradient(circle,var(--blob2)_0%,transparent_70%)] blur-[100px]" />
          </div>

          <motion.div 
            className="max-w-3xl relative z-10"
            initial={false}
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
          >
            {/* Eyebrow */}
            <motion.div variants={STAGGER_CHILD_VARIANTS} className="flex items-center gap-4 mb-10">
              <div className="w-10 h-[1px] bg-accent" />
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-accent">
                {SITE_META.role} · {SITE_META.location}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={STAGGER_CHILD_VARIANTS}
              className="text-[clamp(36px,8vw,72px)] font-serif text-ink leading-[1.1] tracking-tight mb-8 whitespace-nowrap"
            >
             Designing for{" "}
            <span className="italic text-accent font-semibold">
               real people
             </span>
              ,{" "}
             <span className="font-sans font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
               real problems
             </span>.
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={STAGGER_CHILD_VARIANTS}
              className="text-lg md:text-xl font-sans text-ink-secondary max-w-3xl leading-relaxed mb-12"
            >
             I&apos;m a UI/UX designer with a frontend background, focused on creating accessible, human-centred digital experiences for Indian users. I design with empathy — always starting with research before pixels.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={STAGGER_CHILD_VARIANTS} className="flex flex-wrap items-center gap-6 mb-20">
              <Magnetic>
                <a 
                  href="/#work" 
                  className="inline-flex items-center justify-center px-10 py-4 text-base font-semibold text-surface bg-ink rounded-full transition-transform active:scale-95 shadow-lg hover:shadow-ink/20"
                >
                  View case studies ↓
                </a>
              </Magnetic>
            </motion.div>

            {/* Stats Row */}
            <motion.div variants={STAGGER_CHILD_VARIANTS} className="grid grid-cols-3 gap-8 pt-10 border-t border-ink/5 max-w-2xl">
              {HOME_DATA.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col gap-1 group">
                  <span className="text-4xl font-serif text-ink group-hover:text-accent transition-colors duration-300">{stat.value}</span>
                  <span className="text-xs font-bold uppercase tracking-widest text-ink-tertiary">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Designer Identity Banner */}
      <div className="-mx-4 md:-mx-8 lg:-mx-12">
        <DesignerBanner />
        <ProcessMarquee />
      </div>

      <section id="work" className="py-24">
        {/* SECTION HEADER */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-[1px] bg-ink" />
            <span className="text-sm font-medium uppercase tracking-widest text-ink">
              Selected work
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif text-ink tracking-tight max-w-2xl">
            Three case studies, built from real research
          </h2>
        </div>
        
        {/* CASE STUDY CARDS */}
        <div className="flex flex-col gap-8 w-auto max-w-5xl mx-auto">
          {studiesWithImages.map((study, idx) => (
            <ProjectCard 
              key={study.id}
              projectId={study.id}
              index={idx}
              title={study.title} 
              description={study.description}
              tags={study.tags}
              process={study.process}
              href={study.slug} 
              colorName={study.colorName as "navy" | "green" | "teal"}
              screensRow1={study.screensRow1}
              screensRow2={study.screensRow2}
              meta={study.meta}
            />
          ))}
        </div>
      </section>

      <section className="py-24 border-t border-border mt-12 overflow-hidden">
        <AvailabilityBanner />
      </section>

      {/* Decorative Hero Blobs */}
      <div className="fixed top-0 left-0 w-full h-screen pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-[radial-gradient(circle,var(--blob1)_0%,transparent_70%)] opacity-30 blur-[100px] animate-pulse" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-[radial-gradient(circle,var(--blob2)_0%,transparent_70%)] opacity-20 blur-[80px]" />
      </div>
    </PageTransition>
  );
}

