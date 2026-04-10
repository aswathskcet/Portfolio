"use client";

import { PageTransition } from "@/components/ui/PageTransition";
import { ProjectCard } from "@/components/ui/ProjectCard";
import DesignerBanner from "@/components/DesignerBanner";
import ProcessMarquee from "@/components/ProcessMarquee";
import { motion, Variants } from "framer-motion";
import { HOME_DATA, CASE_STUDIES, SITE_META } from "@/data/portfolio";

const STAGGER_CHILD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

import { Magnetic } from "@/components/ui/Magnetic";
import { AvailabilityBanner } from "@/components/ui/AvailabilityBanner";

export default function Home() {
  return (
    <PageTransition>
      <section className="min-h-[85vh] flex flex-col justify-center relative pt-12 pb-24">
        {/* Card Banner Container */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative -mx-6 md:-mx-12 lg:-mx-24 overflow-hidden border-y border-border shadow-md bg-surface/40 backdrop-blur-xl px-[clamp(24px,5vw,80px)] py-16 md:py-24"
        >
          {/* Internal Mesh Glow Decoration */}
          <div className="absolute inset-0 -z-10 pointer-events-none opacity-40">
            <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-[radial-gradient(circle,var(--blob1)_0%,transparent_70%)] blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-[radial-gradient(circle,var(--blob2)_0%,transparent_70%)] blur-[100px]" />
          </div>

          <motion.div 
            className="max-w-4xl relative z-10"
            initial="hidden"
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
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                {SITE_META.role} · {SITE_META.location}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1 
              variants={STAGGER_CHILD_VARIANTS}
              className="text-[clamp(42px,9vw,92px)] font-serif text-ink leading-[1] tracking-tight mb-8 text-balance"
            >
              {HOME_DATA.heroHeadingLight} <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }} className="italic text-accent">{HOME_DATA.heroHeadingItalic}</motion.span> {HOME_DATA.heroHeadingDark}
            </motion.h1>

            {/* Subheading */}
            <motion.p 
              variants={STAGGER_CHILD_VARIANTS}
              className="text-lg md:text-xl font-sans text-ink-secondary max-w-2xl leading-relaxed mb-12"
            >
              {HOME_DATA.heroSubheading}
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
      <div className="-mx-6 md:-mx-12 lg:-mx-24">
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
        <div className="flex flex-col gap-8 w-full max-w-5xl mx-auto">
          {CASE_STUDIES.map((study, idx) => (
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

