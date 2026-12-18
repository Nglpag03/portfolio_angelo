export type Project = {
  slug: string;
  name: string;
  tagline: string;
  problem: string;
  built: string;
  outcome: string;
  stack: string[];
  links: { label: string; href: string; note?: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "speaknotes",
    name: "SpeakNotes",
    tagline: "Voice-to-text meeting minutes with AI summarization",
    problem:
      "Meeting minutes are slow to write and easy to lose. The CICS department needed a reliable way to capture and summarize official meetings.",
    built:
      "A web platform that transcribes speech in real time (ElevenLabs), generates context-aware summaries (Gemini + Groq), and stores structured records with auth and real-time persistence (Supabase + PostgreSQL). Deployed on Vercel, versioned on GitHub.",
    outcome:
      "Adopted by the CICS department for official meeting documentation. My thesis system.",
    stack: ["React", "Supabase", "PostgreSQL", "ElevenLabs", "Gemini", "Groq", "Vercel"],
    links: [
      { label: "Live app", href: "https://speaknotes-one.vercel.app", note: "Sign-in required" },
      { label: "Source", href: "https://github.com/Nglpag03/Speaknotes_react" },
    ],
    featured: true,
  },
  {
    slug: "dentnotes",
    name: "DentNotes Mobile",
    tagline: "Dental clinic documentation and record management",
    problem:
      "A dental student needed a way to document patient records and clinic notes on mobile.",
    built:
      "A cross-platform app (React Native + Expo) with secure auth and real-time storage (Supabase + PostgreSQL), plus AI-assisted note processing via Gemini.",
    outcome: "Real client project, delivered and in use. Android build distributed via Expo.",
    stack: ["React Native", "Expo", "Supabase", "PostgreSQL", "Gemini", "TypeScript"],
    links: [
      {
        label: "Android build",
        href: "https://expo.dev/accounts/angelo_21/projects/dentnotes-mobile/builds/a3a04db3-4033-47f4-a07f-5135250d5a77",
      },
      { label: "Source", href: "https://github.com/Nglpag03/DentNotes-Mobile" },
    ],
    featured: true,
  },
  {
    slug: "barangay-system",
    name: "Barangay System",
    tagline: "Local records management web app",
    problem: "Barangay-level records are often tracked on paper or scattered spreadsheets.",
    built:
      "A records-management web application for a barangay, built with SCSS-styled components and structured data entry.",
    outcome: "Coursework / practice project exploring data-heavy UI and styling.",
    stack: ["SCSS", "Web"],
    links: [{ label: "Source", href: "https://github.com/Nglpag03/barangay-system" }],
  },
];