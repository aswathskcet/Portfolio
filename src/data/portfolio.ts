export const SITE_META = {
  name: "Aswath K",
  role: "UI/UX Designer",
  location: "Coimbatore, Tamil Nadu",
  email: "aswath2847@gmail.com",
  github: "https://github.com/aswathskcet",
  linkedin: "https://www.linkedin.com/in/aswath-k-816400358/",
  domain: "https://aswath.vercel.app", 
}

export const HOME_DATA = {
  heroHeadingLight: "Designing for real people, real problems",
  heroSubheading: "I&apos;m a UI/UX designer with a frontend background, focused on creating accessible, human-centred digital experiences for Indian users. I design with empathy — always starting with research before pixels.",
  stats: [
    { value: "3", label: "Case Studies" },
    { value: "19", label: "Screens Designed" },
    { value: "2", label: "Languages" }
  ]
}

export const ABOUT_DATA = {
  heading: "Designing with empathy, rooted in Coimbatore",
  bio: [
    "I'm a UI/UX designer and frontend developer based in Coimbatore, graduating in 2026 from Sri Krishna College of Engineering and Technology with a B.E in Computer Science and Design.",
    "I came to UX through frontend development — building things in React made me deeply curious about the decisions behind what to build and why. That led me to user research, Figma, and three end-to-end case studies focused on real Indian users.",
    "I'm particularly passionate about accessibility and Tamil language design — two areas consistently underserved in Indian product design. Open to internships and junior UX/UI roles."
  ],
  education: [
    { title: "B.E Computer Science and Design", College: "Sri Krishna College of Engineering and Technology", timeline: "2023 - 2026", details: "CGPA: 6.5" },
    { title: "Diploma (Computer Science)", College: "P.A Polythenic College", timeline: "2020 - 2023", details: "80%" }
  ],
  certifications: [
    { text: "TCS iON Career Edge - Young Professional" },
    { text: "TCS iON Communication Skills" }
  ],
  tools: ["Figma", "FigJam", "React.js", "Next.js", "Tailwind CSS", "Framer Motion", "Principle"]
}

export const CASE_STUDIES = [
  {
    id: "mparivahan",
    slug: "/work/mparivahan",
    title: "mParivahan Redesign",
    tagline: "Simplifying the citizen experience for every Indian",
    description: "A complete UX/UI overhaul of India's national transport app, focusing on accessibility, clear information architecture, and multi-lingual support.",
    tags: ["Government UX", "Redesign", "Accessibility", "Tamil Localisation", "Figma", "8 weeks"],
    process: ["Heuristic Audit", "User Interviews", "Define Flows", "Wireframes", "Hi-fi UI", "Test + Iterate"],
    colorName: "navy",
    colorHex: "#C84B2F",
    nextProjectSlug: "/work/budget-flow",
    nextProjectName: "Budget Flow",
    meta: "UX Researcher + UI Designer · 8 weeks · Figma · FigJam · Maze",
    screensRow1: [
      { label: "Home dashboard", id: "home_dashboard" },
      { label: "Digital DL card", id: "dl_card" },
      { label: "RC & compliance", id: "rc_details" },
      { label: "My challans", id: "challans" }
    ],
    screensRow2: [
      { label: "Tamil localisation", id: "tamil_home" },
      { label: "Before/after", id: "before_after", span: 2 }
    ],
    insights: [
      "Information overload",
      "Hidden primary actions",
      "Language barrier",
      "Accessibility issues",
      "Trust & authenticity anxiety"
    ],
    personas: [
      {
        name: "Gautam, 22",
        role: "Student, Coimbatore",
        context: "Low digital literacy, speaks only Tamil",
        frustration: "Needs to show DL to traffic police quickly without panic"
      },
      {
        name: "Midhun, 23",
        role: "IT Employee, Chennai",
        context: "High digital literacy, busy lifestyle",
        frustration: "Keeps forgetting insurance renewal dates and emission test checks"
      }
    ],
    iterations: [
      { prob: "Users couldn&apos;t find DL quickly", fix: "Moved digital DL to a persistent &apos;wallet&apos; tab on the bottom nav" },
      { prob: "Challan terminology varied across states", fix: "Standardized to &apos;Traffic Fines&apos; with clear visual hierarchy" },
      { prob: "Tamil translation was too formal", fix: "Used conversational spoken Tamil phrasing for better comprehension" }
    ],
    outcomes: [
      { stat: "12s", desc: "Average time to find digital DL (down from 45s)" },
      { stat: "3 Taps", desc: "Maximum taps to reach core features" },
      { stat: "100%", desc: "Task completion rate in Tamil accessibility tests" }
    ]
  },
  {
    id: "budget-flow",
    slug: "/work/budget-flow",
    title: "Budget Flow",
    tagline: "Savings without shame for young Indians aged 18–28",
    description: "A conceptual mobile app aimed at younger demographics to gamify and simplify personal finance and budget tracking.",
    tags: ["Mobile App", "FinTech", "Emotional Design", "India-first", "Figma", "10 weeks"],
    process: ["Survey · 20 users", "Interviews", "Affinity Map", "Lo-fi Sketches", "Hi-fi UI", "Test + Iterate"],
    colorName: "green",
    colorHex: "#1B5E20",
    nextProjectSlug: "/work/healthconnect",
    nextProjectName: "Healthconnect",
    meta: "Product Designer · 10 weeks · Figma · Notion",
    screensRow1: [
      { label: "Home dashboard", id: "home_dashboard" },
      { label: "Goal detail", id: "goal_detail" },
      { label: "Weekly wrap", id: "weekly_wrap" },
      { label: "Add expense", id: "add_expense" }
    ],
    screensRow2: [
      { label: "Income select", id: "income_select" },
      { label: "Empty state", id: "empty_state" },
      { label: "Insights", id: "insights" }
    ],
    quote: {
      text: "By the 25th I&apos;m already asking friends to lend me ₹200. I don&apos;t even know where it went.",
      author: "Survey respondent, 22, college student"
    },
    insights: [
      "Shame & avoidance",
      "UPI blindness",
      "Family financial pressure",
      "Goal motivation works",
      "Irregular income reality"
    ],
    personas: [
      {
        name: "Sibi, 22",
        role: "Final year student, SKCET Coimbatore",
        context: "₹8,000/mo + freelance",
        frustration: "MacBook ₹75,000 in 8 months"
      },
      {
        name: "Sanjay, 22",
        role: "Junior developer, OMR Chennai",
        context: "₹32,000/mo (Sends ₹5,000 home monthly)",
        frustration: "Emergency fund + Goa trip"
      }
    ],
    iterations: [
      { prob: "Goal ring confusion", fix: "Added ₹ amount + &apos;24.5% Complete&apos; badge inside ring" },
      { prob: "&apos;Other&apos; category felt wrong", fix: "Added dedicated &apos;Family&apos; category — most appreciated feature" },
      { prob: "Weekly wrap too much data", fix: "Reduced to 3 insights maximum" }
    ],
    outcomes: [
      { stat: "5/5", desc: "Goal setup under 90s" },
      { stat: "3 Tap", desc: "Average to login an expense" },
      { stat: "100%", desc: "Prefer over their current finance app" }
    ]
  },
  {
    id: "healthconnect",
    slug: "/work/healthconnect",
    title: "Healthconnect",
    tagline: "Trust, calm, and accessibility for every patient in Coimbatore",
    description: "An accessible telehealth and booking platform designed in partnership with PSG Hospital, optimized for elderly rural patients.",
    tags: ["Healthcare UX", "Accessibility", "Tamil Localisation", "PSG Hospital", "Figma", "10 weeks"],
    process: ["Competitor Audit", "Field Observation", "Interviews", "Personas + Flows", "Hi-fi UI", "Accessibility Test"],
    colorName: "teal",
    colorHex: "#00695C",
    nextProjectSlug: "/work/mparivahan",
    nextProjectName: "mParivahan Redesign",
    meta: "Sole UX/UI Designer · 10 weeks · Figma · Principle",
    screensRow1: [
      { label: "Home", id: "home_screen" },
      { label: "Doctor search", id: "search_results" },
      { label: "Doctor profile", id: "doctor_profile_en" },
      { label: "Booking confirmed", id: "booking_confirmed_en" }
    ],
    screensRow2: [
      { label: "Profile Tamil", id: "doctor_profile_tamil" },
      { label: "Booking Tamil", id: "booking_confirmed_tamil" },
      { label: "Live token status", id: "live_status" }
    ],
    quote: {
      text: "The appointment was at 11am but I waited until 1pm. Nobody told me anything.",
      author: "Clinic waiting room, Coimbatore"
    },
    insights: [
      "Trust anxiety",
      "Time uncertainty",
      "Proxy booking",
      "Fee transparency",
      "Language & literacy gap"
    ],
    personas: [
      {
        name: "Surya, 22",
        role: "Marketing executive, Adyar",
        context: "Books for herself and her 58-year-old mother",
        frustration: "PSG Hospital preferred"
      },
      {
        name: "Rajan, 61",
        role: "Retired teacher, Tambaram",
        context: "Diabetes patient (Tamil interface needed)",
        frustration: "If I press wrong button will I lose my appointment?"
      }
    ],
    iterations: [
      { prob: "Fee not visible in search", fix: "Added fee to every doctor search result card" },
      { prob: "Can&apos;t find &apos;book again&apos;", fix: "Added Recent doctors to home + Book Again CTA on profile" },
      { prob: "Health data anxiety", fix: "Added inline privacy note &apos;only shared with your doctor&apos;" }
    ],
    outcomes: [
      { stat: "5/5", desc: "Patients booked in under 2 mins" },
      { stat: "0", desc: "Users confused about the fee" },
      { stat: "100%", desc: "Independent Tamil booking by Rajan (Persona)" }
    ]
  }
];
