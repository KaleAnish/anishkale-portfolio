import { useEffect, useState } from "react";
import { PORTFOLIO, type Project } from "../data/portfolio";
import { CountUp } from "./CountUp";
import { BookOpen, ExternalLink, FolderOpen, Github, Lock } from "lucide-react";

type Uptime = { online: boolean; ratio: string };

// Reads live numbers from UptimeRobot. If there is no key, or the request
// fails, nothing is shown, so the card never displays a made-up status.
function UptimeStatus({ apiKey, statusPage }: { apiKey: string; statusPage?: string }) {
  const [uptime, setUptime] = useState<Uptime | null>(null);

  useEffect(() => {
    if (!apiKey.startsWith("m")) return; // only monitor-specific keys are safe in public
    const controller = new AbortController();

    fetch("https://api.uptimerobot.com/v2/getMonitors", {
      method: "POST",
      body: new URLSearchParams({ api_key: apiKey, format: "json", custom_uptime_ratios: "30" }),
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        const monitor = data?.monitors?.[0];
        const ratio = Number.parseFloat(monitor?.custom_uptime_ratio ?? monitor?.custom_uptime_ratios);
        // UptimeRobot status codes: 2 = up, 8 = seems down, 9 = down
        if (![2, 8, 9].includes(monitor?.status) || Number.isNaN(ratio)) return;
        // Round down so 99.99 never shows as 100
        setUptime({ online: monitor.status === 2, ratio: String(Math.floor(ratio * 10) / 10) });
      })
      .catch(() => {});

    return () => controller.abort();
  }, [apiKey]);

  if (!uptime) return null;

  const content = (
    <>
      <span
        className={`w-2 h-2 rounded-full ${uptime.online ? "bg-emerald-500" : "bg-amber-500"}`}
        aria-hidden="true"
      />
      API {uptime.online ? "online" : "offline"} · {uptime.ratio}% uptime, last 30 days
    </>
  );
  const className = "inline-flex items-center gap-2 text-xs font-mono text-muted-foreground";

  return statusPage ? (
    <a
      href={statusPage}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} hover:text-primary transition-colors`}
    >
      {content}
    </a>
  ) : (
    <span className={className}>{content}</span>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const { demo, github, docs } = project.links;
  const secondaryButton =
    "inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-border bg-background rounded-md hover:bg-muted hover:border-primary/30 transition-colors";

  return (
    <article className="md:col-span-2 lg:col-span-3 bg-card border border-primary/40 rounded-lg p-6 md:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Featured project
        </span>
        {project.uptime && <UptimeStatus {...project.uptime} />}
      </div>

      <h4 className="text-2xl font-bold leading-snug">{project.title}</h4>
      <p className="text-base text-muted-foreground mt-1">{project.description}</p>

      <div className="grid gap-8 lg:grid-cols-[1fr_2fr] mt-6">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-5 content-start">
          {project.stats?.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end border-l-2 border-primary/50 pl-3">
              <dt className="text-xs text-muted-foreground mt-0.5">{stat.label}</dt>
              <dd className="text-2xl font-bold tracking-tight"><CountUp value={stat.value} /></dd>
            </div>
          ))}
        </dl>
        <ul className="space-y-2 list-disc pl-5 marker:text-primary/50 text-sm text-muted-foreground">
          {project.bullets?.map((bullet) => (
            <li key={bullet} className="leading-relaxed pl-1">{bullet}</li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-3 mt-7">
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/85 transition-colors"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" /> Live demo
          </a>
        )}
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
            <Github className="w-4 h-4" aria-hidden="true" /> GitHub
          </a>
        )}
        {docs && (
          <a href={docs} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
            <BookOpen className="w-4 h-4" aria-hidden="true" /> API docs
          </a>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-border/60 flex flex-wrap gap-x-3 gap-y-1">
        {project.tech.map((tech) => (
          <span key={tech} className="text-xs font-mono text-muted-foreground">{tech}</span>
        ))}
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const githubUrl = project.links.github ?? null;
  const hasGithub = Boolean(githubUrl);

  const cardInner = (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="w-9 h-9 bg-primary/10 rounded-md flex items-center justify-center text-primary shrink-0">
          <FolderOpen className="w-4 h-4" />
        </div>
        <div className="flex gap-3 items-center text-muted-foreground">
          {hasGithub ? (
            <span
              onClick={(e) => {
                e.stopPropagation();
                window.open(githubUrl!, "_blank", "noopener,noreferrer");
              }}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.stopPropagation();
                  window.open(githubUrl!, "_blank", "noopener,noreferrer");
                }
              }}
              title="View on GitHub"
              className="hover:text-primary transition-colors cursor-pointer"
            >
              <Github className="w-4 h-4" />
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1 text-xs text-muted-foreground/60 font-mono px-2 py-0.5 rounded border border-border/50 bg-muted/40 select-none cursor-default"
              title="Repository not yet public"
            >
              <Lock className="w-3 h-3" /> Coming Soon
            </span>
          )}
        </div>
      </div>

      <h4 className="text-base font-bold mb-2 leading-snug transition-colors group-hover:text-primary">
        {project.title}
      </h4>

      <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">
        {project.description}
      </p>

      <p className="text-xs text-foreground/80 mb-5 font-medium border-l-2 border-primary/50 pl-3 leading-relaxed">
        {project.impact}
      </p>

      <div className="mt-auto pt-4 border-t border-border/60 flex flex-wrap gap-x-3 gap-y-1">
        {project.tech.map((tech, i) => (
          <span key={i} className="text-xs font-mono text-muted-foreground">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );

  if (hasGithub) {
    return (
      <a
        href={githubUrl!}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col bg-card border border-border rounded-lg p-6 transition-all duration-200 hover:border-primary/50 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
      >
        {cardInner}
      </a>
    );
  }

  return (
    <div className="group flex flex-col bg-card border border-border rounded-lg p-6 transition-all duration-200">
      {cardInner}
    </div>
  );
}

export function Projects() {
  const { projects } = PORTFOLIO;

  return (
    <section id="projects" className="py-20 px-4 md:px-8 container mx-auto max-w-6xl">
      <h3 className="text-2xl font-bold mb-12 flex items-center gap-4">
        <span className="text-primary font-mono text-lg">04.</span> Projects
        <div className="h-px bg-border flex-1 ml-4" />
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) =>
          project.featured ? (
            <FeaturedProject key={project.title} project={project} />
          ) : (
            <ProjectCard key={project.title} project={project} />
          ),
        )}
      </div>
    </section>
  );
}
