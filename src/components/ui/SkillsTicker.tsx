"use client";




const SKILLS = [
  "Figma",
  "User Research",
  "Wireframing",
  "Prototyping",
  "Usability Testing",
  "Information Architecture",
  "Heuristic Evaluation",
  "Accessibility",
  "Tamil Localisation",
  "React.js",
  "HTML",
  "CSS",
];

export function SkillsTicker() {
  return (
    <div className="w-full overflow-hidden bg-surface border-y border-border py-4 flex items-center">
      <div className="flex animate-ticker whitespace-nowrap min-w-max hover:[animation-play-state:paused]">
        {/* We output the skills array twice (or 4 times) for seamless repeating */}
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center">
            {SKILLS.map((skill, index) => (
              <div key={`${i}-${index}`} className="flex items-center">
                <span className="text-ink font-medium px-4 text-sm md:text-base uppercase tracking-wide">
                  {skill}
                </span>
                <span className="text-accent/50 mr-4">·</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
