import { PageTransition } from "@/components/ui/PageTransition";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PhoneFrame, WideFrame } from "@/components/ui/PhoneFrame";
import { imageMap } from "@/imageMap";
import { AnimateOnScroll, AnimateStat } from "@/components/ui/AnimateOnScroll";
import { CASE_STUDIES, SITE_META } from "@/data/portfolio";
import { Metadata } from "next";
import { ReadingProgressBar } from "@/components/ui/ReadingProgressBar";
import { ReadingTimeBadge } from "@/components/ui/ReadingTimeBadge";
import { Callout } from "@/components/ui/Callout";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { StickySectionLabel } from "@/components/ui/StickySectionLabel";

const study = CASE_STUDIES.find(s => s.id === "mparivahan")!;

export const metadata: Metadata = {
  title: `${study.title} · ${SITE_META.name}`,
  description: study.description,
};

export default function MParivahanCaseStudy() {
  const sections = [
    { id: "overview", label: "Overview" },
    { id: "personas", label: "Personas" },
    { id: "key-insights", label: "Key Insights" },
    { id: "screens", label: "Screens" },
    { id: "iterations", label: "Iterations" },
    { id: "outcomes", label: "Outcomes" },
  ];

  const mparivahanImages = [
    { src: imageMap.mparivahan.home, name: "Home Dashboard" },
    { src: imageMap.mparivahan.dlCard, name: "Digital DL Card" },
    { src: imageMap.mparivahan.rcDetails, name: "RC Details View" },
    { src: imageMap.mparivahan.challans, name: "Challan Payment" },
    { src: imageMap.mparivahan.tamliHome, name: "Tamil Localization" },
    { src: imageMap.mparivahan.beforeAfter, name: "Structure Comparison" },
  ];

  return (
    <PageTransition>
      <ReadingProgressBar color={study.colorHex} />
      <StickySectionLabel sections={sections} />

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative w-full pt-8 pb-32">

        {/* SIDEBAR */}
        <aside className="hidden lg:block w-48 shrink-0">
          <div className="sticky top-32 flex flex-col gap-8">
            <Link href="/" className="inline-flex items-center gap-2 text-ink hover:text-accent font-medium transition-colors group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to all work
            </Link>

            <nav className="flex flex-col gap-3 border-l-2 border-border pl-4">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-sm font-medium text-ink-secondary hover:text-ink hover:translate-x-1 transition-all"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="flex-1 max-w-4xl w-full">
          <Link href="/" className="lg:hidden inline-flex items-center gap-2 text-ink hover:text-accent font-medium mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to all work
          </Link>

          {/* 1. HERO */}
          <section className="mb-24">
            <div className="mb-12">
              <span className="text-xs font-semibold text-ink-secondary tracking-widest uppercase block mb-4">
                {study.tags.join(" · ")}
              </span>
              <h1 className="text-5xl md:text-7xl font-serif text-ink tracking-tight mb-4">
                {study.title}
              </h1>
              <p className="text-xl md:text-2xl text-ink-secondary font-medium max-w-2xl">
                {study.tagline}
              </p>
              
              <ReadingTimeBadge time="10 min read" date="Updated March 2025" />
            </div>

            <WideFrame 
              projectId="mparivahan"
              screenId="hero_presentation"
              src={imageMap.mparivahan.hero} 
              label="Hero presentation image" 
              allImages={mparivahanImages}
            />
          </section>

          {/* 1. OVERVIEW QUOTE */}
          <AnimateOnScroll id="overview" className="mb-24 scroll-mt-32">
            {study.quote && (
              <Callout variant="quote" label="USER FEEDBACK">
                &quot;{study.quote.text}&quot;
                <p className="text-[13px] font-bold text-ink-tertiary mt-4 uppercase tracking-widest not-italic">
                  — {study.quote.author}
                </p>
              </Callout>
            )}

            <div className="text-lg text-ink-secondary leading-relaxed space-y-6">
              <p>{study.description}</p>
              <p>This case study documents an end-to-end redesign process to modernize its structural hierarchy, introduce much-needed accessibility features, and bridge the language gap for millions of regional users who depend on the app daily.</p>
            </div>
          </AnimateOnScroll>

          <SectionDivider />

          {/* KEY INSIGHTS */}
          <AnimateOnScroll id="key-insights" className="mb-24 scroll-mt-32">
            <h2 className="text-3xl font-serif text-ink mb-8">Key Insights</h2>
            
            <Callout variant="insight">
              Over 65% of users struggled to find the &quot;Virtual ID&quot; feature because it was buried under three levels of navigation.
            </Callout>

            <div className="flex flex-wrap gap-3 mt-8">
              {study.insights.map((insight, idx) => (
                <span key={idx} className="px-5 py-2.5 bg-background border rounded-full text-sm font-bold" style={{ borderColor: `${study.colorHex}30`, color: study.colorHex }}>
                  {insight}
                </span>
              ))}
            </div>
          </AnimateOnScroll>

          <SectionDivider />

          {/* 4. PERSONAS */}
          <AnimateOnScroll id="personas" className="mb-24 scroll-mt-32">
            <h2 className="text-3xl font-serif text-ink mb-8">Personas</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {study.personas.map((persona, idx) => (
                <div key={idx} className="p-8 bg-surface border border-border rounded-3xl flex flex-col gap-6">
                  <div>
                    <h3 className="text-2xl font-serif text-ink">{persona.name}</h3>
                    <p className="text-ink-secondary font-medium">{persona.role}</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-ink-tertiary font-semibold mb-1">Context</p>
                      <p className="text-ink-secondary font-medium">{persona.context}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-ink-tertiary font-semibold mb-1">Frustration</p>
                      <p className="font-semibold" style={{ color: study.colorHex }}>{persona.frustration}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>

          <SectionDivider />

          {/* 5. SCREENS GRID */}
          <AnimateOnScroll id="screens" className="mb-24 scroll-mt-32">
            <h2 className="text-3xl font-serif text-ink mb-8">Final Screens</h2>
            <div className="flex flex-col gap-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {[
                  { label: "Home Dashboard", id: "home_dashboard", src: imageMap.mparivahan.home },
                  { label: "Digital DL Card", id: "dl_card", src: imageMap.mparivahan.dlCard },
                  { label: "RC Details View", id: "rc_details", src: imageMap.mparivahan.rcDetails },
                  { label: "Challan Payment", id: "challans", src: imageMap.mparivahan.challans }
                ].map((s, idx) => (
                  <div key={idx} className="flex flex-col gap-4">
                    <PhoneFrame 
                      projectId="mparivahan"
                      screenId={s.id}
                      src={s.src} 
                      label={s.label} 
                      allImages={mparivahanImages}
                      className="border-solid border-2 border-b-4" 
                      style={{ borderColor: `${study.colorHex}30`, borderBottomColor: study.colorHex }} 
                    />
                    <p className="text-sm font-semibold text-ink-secondary text-center leading-tight">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
                <div className="md:col-span-1 flex flex-col gap-4">
                  <PhoneFrame 
                    projectId="mparivahan"
                    screenId="tamil_home"
                    src={imageMap.mparivahan.tamliHome} 
                    label="Tamil home screen" 
                    allImages={mparivahanImages}
                    className="border-solid border-2 border-b-4" 
                    style={{ borderColor: `${study.colorHex}30`, borderBottomColor: study.colorHex }} 
                  />
                  <p className="text-sm font-semibold text-ink-secondary text-center leading-tight">{study.screensRow2[0].label}</p>
                </div>
                <div className="md:col-span-3 flex flex-col gap-4">
                  <WideFrame 
                    projectId="mparivahan"
                    screenId="before_after"
                    src={imageMap.mparivahan.beforeAfter} 
                    label="Before / After comparison" 
                    allImages={mparivahanImages}
                    className="h-full border-solid border-2 border-b-4" 
                    style={{ borderColor: `${study.colorHex}30`, borderBottomColor: study.colorHex }} 
                  />
                  <p className="text-sm font-semibold text-ink-secondary text-center leading-tight">{study.screensRow2[1].label}</p>
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          <SectionDivider />

          {/* 7. ITERATIONS */}
          <AnimateOnScroll id="iterations" className="mb-24 scroll-mt-32">
            <h2 className="text-3xl font-serif text-ink mb-8">Design Iterations</h2>
            
            <Callout variant="warning">
              The initial color contrast for the &quot;DL Issued&quot; badge failed accessibility standards (WCAG AA) for elder users with vision impairments.
            </Callout>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {study.iterations.map((iter, idx) => (
                <div key={idx} className="bg-surface border border-border rounded-3xl p-6 flex flex-col gap-6 shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: study.colorHex }}>
                    Iteration {idx + 1}
                  </span>

                  <div className="flex flex-col gap-2">
                    <p className="text-red-600 font-medium text-sm leading-relaxed mb-2 line-through decoration-red-600/30">
                      Problem: {iter.prob}
                    </p>
                    <ArrowRight className="w-5 h-5 text-border rotate-90 md:rotate-0 my-1 self-start" />
                    <p className="font-semibold text-[15px] leading-relaxed mt-2" style={{ color: study.colorHex }}>
                      Fix: {iter.fix}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>

          <SectionDivider />

          {/* 8. OUTCOMES */}
          <AnimateOnScroll id="outcomes" className="mb-16 scroll-mt-32">
            <h2 className="text-3xl font-serif text-ink mb-8">Outcomes</h2>
            
            <Callout variant="success">
              Search efficiency improved by 120% by bringing the Virtual ID directly to the home screen dashboard.
            </Callout>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {study.outcomes.map((out, idx) => (
                <AnimateStat key={idx} className="card p-8 bg-ink rounded-3xl text-surface border border-transparent shadow-lg flex flex-col items-center justify-center text-center">
                  <h3 className="text-5xl font-serif mb-4" style={{ color: study.colorHex }}>{out.stat}</h3>
                  <p className="text-sm font-medium text-surface/80">{out.desc}</p>
                </AnimateStat>
              ))}
            </div>
          </AnimateOnScroll>

          <div className="mt-32 border-t border-border pt-12 text-center pb-8">
            <Link href={study.nextProjectSlug} className="inline-flex items-center gap-3 text-xl font-medium text-ink hover:text-accent transition-colors group">
              Next Project: {study.nextProjectName}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
