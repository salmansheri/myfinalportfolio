import { certifications } from "@/data/certifications";
import { display, formLabel, SheetHead } from "./site";

const proofLink =
  "group inline-flex items-center gap-2 font-semibold text-carbon underline decoration-carbon-rule underline-offset-4 transition-colors duration-[160ms] hover:decoration-carbon";

function Arrow() {
  return (
    <svg
      className="size-4 flex-none transition-transform duration-[220ms] ease-out-expo group-hover:translate-x-1"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M3 12h16M13 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
    </svg>
  );
}

// Completed courses, each with the certificate itself and the issuer's verification link
export function Certifications() {
  if (certifications.length === 0) return null;
  return (
    <section id="certifications" className="mt-[clamp(2.5rem,4vw,3.5rem)] scroll-mt-8" aria-labelledby="certifications-title">
      <SheetHead id="certifications-title" title="Certifications" large>
        <p className="m-0 flex items-center gap-2.5 text-sm font-semibold tracking-[0.06em] text-carbon uppercase">
          Certificates <strong>{certifications.length}</strong>
        </p>
      </SheetHead>

      <div
        className={`hidden border-b border-carbon-rule py-2.5 sheet:grid sheet:grid-cols-[4.5rem_minmax(0,2fr)_minmax(0,0.8fr)_auto] sheet:gap-4 ${formLabel}`}
        aria-hidden="true"
      >
        <span>#</span>
        <span>Certification</span>
        <span>Completed</span>
        <span className="sr-only">Proof</span>
      </div>

      <ol className="m-0 list-none p-0">
        {certifications.map((cert, i) => (
          <li
            key={cert.pdf}
            data-print-line
            className="relative grid grid-cols-1 gap-y-2.5 border-b border-carbon-rule py-[1.375rem] text-[1.0625rem] sheet:grid-cols-[4.5rem_minmax(0,2fr)_minmax(0,0.8fr)_auto] sheet:items-center sheet:gap-4"
          >
            <span
              data-print-head
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-3 -left-1.5 w-1.5 bg-carbon opacity-0"
            />
            <span className={`${display} text-[1.75rem] leading-none font-extrabold text-carbon`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              <span className="block font-semibold">{cert.title}</span>
              <span className="mt-1 block text-[0.9375rem] text-ink-soft">
                {[cert.issuer, cert.instructor, cert.hours && `${cert.hours} hours`].filter(Boolean).join(" · ")}
              </span>
            </span>
            <span className="font-medium">{cert.completed}</span>
            <span className="flex flex-wrap gap-x-5 gap-y-2">
              <a href={cert.pdf} target="_blank" rel="noreferrer" className={proofLink}>
                Certificate
                <span className="sr-only">(PDF, opens in a new tab)</span>
                <Arrow />
              </a>
              {cert.verify && (
                <a href={cert.verify} target="_blank" rel="noreferrer" className={proofLink}>
                  Verify
                  <span className="sr-only">on {cert.issuer} (opens in a new tab)</span>
                  <Arrow />
                </a>
              )}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
