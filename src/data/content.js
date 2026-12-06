/** @typedef {{ title: string, description: string, cta: string, url: string, tag: string }} Project */
/** @typedef {{ role: string, company: string, dates: string, lens: "Quality" | "Design" | "Business" }} Role */

// The supplied portrait is used here as requested; replace this path only if needed.
export const LINKEDIN_URL = "https://www.linkedin.com/in/jayadevpm/";
export const GITHUB_URL = "https://github.com/jayadev98";
export const EMAIL = "jayadevkrishnan.pm@gmail.com";
export const RESUME_URL = "https://drive.google.com/file/d/1863adsK-RgLhX7f3QKKSRnB9mz_uT05B/view?usp=drive_link";
export const PROFILE_PHOTO_URL = "./assets/my-photo.jpg";
export const LEAP_ASSIST_URL = "https://drive.google.com/file/d/1KJbntE8qI3PC4V9-SE769NTc6IsIn-KE/view?usp=sharing";
export const VOICE_INPUT_URL = "https://drive.google.com/file/d/1FdriXTdw0ojEklbsNkiCFPU4gUzOq7R9/view?usp=sharing";
export const GUMLOOP_URL = "https://drive.google.com/file/d/1wJfGrOZZnf9J83eSJMPDBRgHVJIYuMhh/view?usp=sharing";

export const CONTENT = {
  name: "Jayadev Krishnan",
  location: "Chennai, India",
  jobTitle: "Aspiring Product Manager",
  email: EMAIL,
  links: {
    linkedin: LINKEDIN_URL,
    github: GITHUB_URL,
    resume: RESUME_URL,
    photo: PROFILE_PHOTO_URL
  },
  nav: {
    aria: "Main navigation",
    items: [
      { label: "Projects", href: "#projects" },
      { label: "About", href: "#about" },
      { label: "Experience", href: "#experience" },
      { label: "Education", href: "#education" },
      { label: "Contact", href: "#contact" }
    ],
    resume: "Resume ↗",
    commandHint: "⌘K / Ctrl+K",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    theme: "Toggle colour theme"
  },
  hero: {
    eyebrow: "Hi, I’m Jayadev Krishnan.",
    availability: "Open to Product Manager roles",
    headline: "I turn messy, real-world problems into products people actually use.",
    subline: "Aspiring Product Manager · Chennai, India",
    journey: ["QA", "Product Design", "Business Analysis", "Product Management"],
    primaryCta: "View my work ↓",
    resumeCta: "Resume ↗",
    scroll: "Scroll",
    city: "Chennai",
    timezone: "Asia/Kolkata",
    timeSuffix: "IST"
  },
  sections: {
    projects: { number: "01", eyebrow: "Projects", titleLead: "Selected ", titleAccent: "projects" },
    about: { number: "02", eyebrow: "About", titleLead: "About ", titleAccent: "me" },
    experience: { number: "03", eyebrow: "Experience", titleLead: "Work ", titleAccent: "experience" },
    education: { number: "04", eyebrow: "Education", titleLead: "Education & ", titleAccent: "certifications" },
    contact: { number: "05", eyebrow: "Contact", titleLead: "Let’s build something people ", titleAccent: "actually use." }
  },
  projects: [
    { index: "01", title: "Leap Assist", tag: "AI product", description: "An AI companion that helps working professionals finish their upskilling courses without burning out.", cta: "View project ↗", url: LEAP_ASSIST_URL, visual: "progress" },
    { index: "02", title: "Voice Input for ChatGPT India", tag: "PRD · AI", description: "A PRD to turn voice from an ignored feature into a trusted habit for Indian students.", cta: "Read the PRD ↗", url: VOICE_INPUT_URL, visual: "waveform" },
    { index: "03", title: "Gumloop Teardown", tag: "Teardown · Onboarding", description: "What Gumloop’s onboarding gets right, where new users get lost, and how I’d fix it.", cta: "Read the teardown ↗", url: GUMLOOP_URL, visual: "path" }
  ],
  about: {
    paragraphOne: "I’m an aspiring Product Manager from Chennai with a background that most PMs have to learn the hard way: I’ve tested products as a QA engineer, designed them as a product designer, and specified and shipped them as a business analyst, across healthcare and airline systems.",
    paragraphTwo: "That path taught me to see a product from every seat at the table: what the user struggles with, what engineering can realistically build, and what the business needs to measure. I’m now bringing those three views together in a PM role.",
    portraitAlt: "Portrait of Jayadev Krishnan",
    photoPlaceholder: "Your photo here",
    place: "Chennai, India",
  },
  experience: [
    { role: "Business Analyst", company: "Neurealm, Chennai", dates: "Jul 2025 – Apr 2026", lens: "Business" },
    { role: "Product Designer", company: "Redict Electronics", dates: "Aug 2023 – Jul 2025", lens: "Design" },
    { role: "Industrial Designer Intern", company: "TI Cycles of India, Chennai", dates: "Feb 2023 – Aug 2023", lens: "Design" },
    { role: "Quality Assurance Tester", company: "PPP Infotech Ltd, Chennai", dates: "Jul 2020 – Sep 2021", lens: "Quality" },
    { role: "Web Content & UI Production Associate", company: "Educurve Learning Solutions LLP, Chennai", dates: "Nov 2019 – Jun 2020", lens: "Design" }
  ],
  filters: ["All", "Quality", "Design", "Business"],
  education: [
    { institution: "Vellore Institute of Technology", programme: "Master’s degree, Industrial Design", dates: "Aug 2021 – Aug 2023", monogram: "VIT", kind: "degree" },
    { institution: "Rajalakshmi Engineering College", programme: "Bachelor of Engineering (BE), Mechatronics", dates: "Jul 2015 – Apr 2019", monogram: "REC", kind: "degree" }
  ],
  certifications: [
    { institution: "Indian Institute of Management, Kozhikode", programme: "General Management Programme in the Age of AI (Business Administration and Management, General)", dates: "Oct 2026 – Present", monogram: "IIMK", status: "In progress" },
    { institution: "NextLeap", programme: "Fellowship, Product Management", dates: "Jul 2025 – Oct 2025", monogram: "NL" },
    { institution: "Google", programme: "Foundations of User Experience (UX) Design", dates: "Jun 2023 – Aug 2023", monogram: "G" },
    { institution: "NPTEL", programme: "Design, Technology and Innovation", dates: "Feb 2022 – Apr 2022", monogram: "N" }
  ],
  contact: {
    copyEmail: "Copy email",
    copied: "Email copied",
    linkedin: "LinkedIn",
    github: "GitHub",
    resume: "Resume"
  },
  palette: {
    placeholder: "Navigate · Links · Actions",
    groupNavigate: "Navigate",
    groupLinks: "Links",
    groupActions: "Actions",
    copyEmail: "Copy email",
    toggleTheme: "Toggle theme",
  },
  footer: {
    rights: "©",
    separator: "·",
    backToTop: "Back to top ↑"
  },
  notFound: {
    eyebrow: "404 / QUALITY CHECK",
    title: "Bug #404: Page not found.",
    detail: "Severity: low. Priority: take me home.",
    home: "Back to home ↑"
  }
};
