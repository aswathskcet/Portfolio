import { PageTransition } from "@/components/ui/PageTransition";
import { ArrowUpRight, Mail, Award } from "lucide-react";
import { ABOUT_DATA, SITE_META } from "@/data/portfolio";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `About · ${SITE_META.name}`,
  description: ABOUT_DATA.heading,
};

const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function About() {
  return (
    <PageTransition className="">
      <div className="py-16 md:py-24 max-w-6xl mx-auto w-full">
        <h1 className="text-5xl md:text-7xl font-serif text-ink tracking-tight mb-16 max-w-3xl">
          {ABOUT_DATA.heading}
        </h1>
        
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-16 lg:gap-24 leading-relaxed">
          {/* LEFT COLUMN: BIO */}
          <div className="text-lg md:text-xl text-ink-secondary space-y-8 font-sans">
            {ABOUT_DATA.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* RIGHT COLUMN: EDUCATION, CERTS, TOOLS, CONTACT */}
          <div className="flex flex-col gap-12">
            
            {/* EDUCATION */}
            <div>
              <h3 className="font-medium text-xs uppercase tracking-widest text-ink-secondary mb-6">Education</h3>
              <div className="flex flex-col gap-4">
                {ABOUT_DATA.education.map((edu, idx) => (
                  <div key={idx} className="bg-surface border border-border p-6 rounded-2xl hover:shadow-sm transition-shadow">
                    <h4 className="font-semibold text-ink text-base">{edu.title}</h4>
                    <p className="text-ink-secondary mt-1 text-sm">{edu.College}</p>
                    <div className="flex items-center gap-2 mt-4 text-xs font-medium text-ink-tertiary">
                      <span>{edu.timeline}</span>
                      <span>&bull;</span>
                      <span className="text-accent/80 font-semibold">{edu.details}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CERTIFICATIONS */}
            <div>
              <h3 className="font-medium text-xs uppercase tracking-widest text-ink-secondary mb-6">Certifications</h3>
              <ul className="space-y-4">
                {ABOUT_DATA.certifications.map((cert, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <Award className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-ink text-base">{cert.text}</h4>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* TOOLS PILLS */}
            <div>
              <h3 className="font-medium text-xs uppercase tracking-widest text-ink-secondary mb-6">Toolkit</h3>
              <div className="flex flex-wrap gap-2">
                {ABOUT_DATA.tools.map(skill => (
                  <span key={skill} className="px-3.5 py-1.5 bg-background border border-border rounded-full text-sm font-medium text-ink-secondary hover:text-ink hover:border-ink transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* CONTACT CARD */}
            <div className="bg-ink text-surface p-8 rounded-3xl mt-4">
              <h3 className="font-serif text-4xl mb-2">Let&apos;s connect</h3>
              <p className="text-surface/70 text-sm font-medium mb-10">Open to internships & junior UX/UI roles · 2026</p>
              
              <div className="flex flex-col gap-1">
                <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=new" target="_blank" rel="noopener noreferrer" className="group flex flex-col sm:flex-row sm:items-center justify-between py-4 border-b border-surface/10 last:border-0 hover:border-surface/30 transition-colors">
                  <div className="flex items-center gap-4 mb-2 sm:mb-0 text-surface/80">
                    <Mail className="w-5 h-5" />
                    <span className="font-medium">Email</span>
                  </div>
                  <div className="flex items-center gap-2 text-surface group-hover:text-accent transition-colors">
                    {SITE_META.email} <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
                
                <a href={SITE_META.github} target="_blank" rel="noopener noreferrer" className="group flex flex-col sm:flex-row sm:items-center justify-between py-4 border-b border-surface/10 last:border-0 hover:border-surface/30 transition-colors">
                  <div className="flex items-center gap-4 mb-2 sm:mb-0 text-surface/80">
                    <GithubIcon className="w-5 h-5" />
                    <span className="font-medium">GitHub</span>
                  </div>
                  <div className="flex items-center gap-2 text-surface group-hover:text-accent transition-colors">
                    github.com/aswathskcet <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>

                <a href={SITE_META.linkedin} target="_blank" rel="noopener noreferrer" className="group flex flex-col sm:flex-row sm:items-center justify-between py-4 border-b border-surface/10 last:border-0 hover:border-surface/30 transition-colors">
                  <div className="flex items-center gap-4 mb-2 sm:mb-0 text-surface/80">
                    <LinkedinIcon className="w-5 h-5" />
                    <span className="font-medium">LinkedIn</span>
                  </div>
                  <div className="flex items-center gap-2 text-surface group-hover:text-accent transition-colors">
                    Connect on LinkedIn <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </PageTransition>
  );
}
