// Every certification on the homepage lives here, newest first.
// Certificate PDFs go in public/certificate/ and are referenced as "/certificate/<file>".

export type Certification = {
  title: string;
  issuer: string;
  instructor: string | null;
  completed: string;
  hours: number | null;
  pdf: string;
  verify: string | null;
};

export const certifications: Certification[] = [
  {
    title: "Build a Microservices App with .NET and Next.js from Scratch",
    issuer: "Udemy",
    instructor: "Neil Cummings",
    completed: "Nov 2026",
    hours: 61,
    pdf: "/certificate/dotnetmicro.pdf",
    verify: "https://ude.my/UC-d494cb8b-6333-4160-9b72-baec49d0996c",
  },
];

export const resume = "/resume/Salman_Sheriff_Resume_General.pdf";
