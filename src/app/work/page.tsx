import { PageTransition } from "@/components/ui/PageTransition";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { imageMap } from "@/imageMap";

export default function Work() {
  return (
    <PageTransition className="">
      <div className="py-16 md:py-24 w-full">
        <h1 className="text-6xl md:text-8xl font-serif text-ink tracking-tight mb-8">Selected<br/><span className="text-ink-tertiary">Work</span></h1>
        
        <div className="flex flex-col gap-16 mt-20 max-w-5xl mx-auto w-full">
          <ProjectCard 
            index={0}
            projectId="mparivahan"
            title="mParivahan Redesign" 
            description="A complete UX/UI overhaul of India's national transport app, focusing on accessibility, clear information architecture, and multi-lingual support."
            tags={["Government UX", "Redesign", "Accessibility", "Tamil Localisation", "Figma", "8 weeks"]}
            process={["Heuristic Audit", "User Interviews", "Define Flows", "Wireframes", "Hi-fi UI", "Test + Iterate"]}
            href="/work/mparivahan" 
            colorName="navy"
            screensRow1={[
              { label: "Home dashboard",   src: imageMap.mparivahan.home },
              { label: "Digital DL card",  src: imageMap.mparivahan.dlCard },
              { label: "RC & compliance",  src: imageMap.mparivahan.rcDetails },
              { label: "My challans",      src: imageMap.mparivahan.challans },
            ]}
            meta="UX Researcher + UI Designer · 8 weeks · Figma · FigJam · Maze"
          />

          <ProjectCard 
            index={1}
            projectId="budget-flow"
            title="Budget Flow" 
            description="A conceptual mobile app aimed at younger demographics to gamify and simplify personal finance and budget tracking."
            tags={["Mobile App", "FinTech", "Emotional Design", "India-first", "Figma", "10 weeks"]}
            process={["Survey · 20 users", "Interviews", "Affinity Map", "Lo-fi Sketches", "Hi-fi UI", "Test + Iterate"]}
            href="/work/budget-flow" 
            colorName="green"
            screensRow1={[
              { label: "Home dashboard", src: imageMap.budgetFlow.home },
              { label: "Goal detail",    src: imageMap.budgetFlow.goalDetail },
              { label: "Weekly wrap",    src: imageMap.budgetFlow.weeklyWrap },
              { label: "Add expense",    src: imageMap.budgetFlow.addExpense },
            ]}
            meta="Product Designer · 10 weeks · Figma · Notion"
          />

          <ProjectCard 
            index={2}
            projectId="healthconnect"
            title="Healthconnect" 
            description="An accessible telehealth and booking platform designed in partnership with PSG Hospital, optimized for elderly rural patients."
            tags={["Healthcare UX", "Accessibility", "Tamil Localisation", "PSG Hospital", "Figma", "10 weeks"]}
            process={["Competitor Audit", "Field Observation", "Interviews", "Personas + Flows", "Hi-fi UI", "Accessibility Test"]}
            href="/work/healthconnect" 
            colorName="teal"
            screensRow1={[
              { label: "Home",              src: imageMap.healthconnect.home },
              { label: "Doctor search",     src: imageMap.healthconnect.searchResults },
              { label: "Doctor profile",    src: imageMap.healthconnect.doctorProfileEn },
              { label: "Booking confirmed", src: imageMap.healthconnect.bookingConfirmedEn },
            ]}
            meta="Sole UX/UI Designer · 10 weeks · Figma · Principle"
          />
        </div>
      </div>
    </PageTransition>
  );
}
