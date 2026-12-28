import { PORTFOLIO } from "../data/portfolio";
import { ExternalLink, GraduationCap } from "lucide-react";

export function Experience() {
  const { experience, education } = PORTFOLIO;

  return (
    <section id="experience" className="py-20 bg-card px-4 md:px-8">
      <div className="container mx-auto max-w-4xl">

        <h3 className="text-2xl font-bold mb-8 flex items-center gap-4">
          <span className="text-primary font-mono text-lg">03.</span> Education & Experience
          <div className="h-px bg-border flex-1 ml-4" />
        </h3>

        <div className="mb-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {education.map((edu, i) => (
            <div key={i} className="flex gap-3 p-4 rounded-lg border border-border bg-background">
              <div className="mt-0.5 shrink-0 text-primary">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground leading-snug">{edu.degree}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{edu.school}</p>
                <p className="text-xs font-mono text-primary/70 mt-1">{edu.period}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-10 border-l border-border pl-6">
          {experience.map((exp, index) => (
            <div key={index} className="relative">
              <div className="absolute -left-[31px] top-1.5 w-3 h-3 bg-primary rounded-full border-4 border-card" />

              <div className="flex items-start gap-3 mb-3">
                {exp.logo && (
                  <div
                    className="shrink-0 flex items-center justify-center rounded-xl border border-border bg-white"
                    style={{ width: 56, height: 56 }}
                  >
                    <img
                      src={exp.logo}
                      alt={exp.logoAlt}
                      loading="lazy"
                      style={{ maxHeight: 36, maxWidth: 44, objectFit: "contain", display: "block" }}
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <h4 className="text-base font-bold text-foreground leading-snug">
                    {exp.role}{" "}
                    <span className="text-primary">@ {exp.company}</span>
                  </h4>
                  <p className="text-xs font-mono text-muted-foreground mt-0.5">{exp.period}</p>
                </div>
              </div>

              <ul className="space-y-2 text-muted-foreground list-disc pl-5 marker:text-primary/50">
                {exp.bullets.map((bullet, i) => (
                  <li key={i} className="leading-relaxed pl-1 text-sm">{bullet}</li>
                ))}
              </ul>

              {exp.links && (
                <div className="flex flex-wrap gap-3 mt-4 pl-5">
                  {exp.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-border rounded hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" aria-hidden="true" /> {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
