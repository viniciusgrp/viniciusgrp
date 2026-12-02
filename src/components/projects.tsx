"use client";

import { ArrowUpRight } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/reveal";
import { projects } from "@/data/projects";

export function Projects() {
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section
      id="projetos"
      className="border-t border-border/40 px-6 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <h2 className="font-display text-sm font-semibold tracking-[0.2em] text-accent uppercase">
            Projetos
          </h2>
          <p className="mt-4 max-w-lg text-muted">
            Produtos que construí e mantenho - do agendamento à aprendizagem
            corporativa.
          </p>
        </FadeIn>

        {featured.map((project, index) => (
          <FadeIn
            key={project.name}
            delay={0.08 + index * 0.05}
            className={index === 0 ? "mt-16" : undefined}
          >
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border-t border-border py-10 transition-colors"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <p className="text-xs tracking-[0.18em] text-accent uppercase">
                  Destaque
                </p>
                <span className="inline-flex items-center gap-1 text-sm text-muted transition-colors group-hover:text-accent">
                  {project.href.replace(/^https?:\/\//, "")}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <h3 className="font-display mt-6 text-4xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent md:text-6xl">
                {project.name}
              </h3>
              <p className="mt-3 text-lg text-muted md:text-xl">
                {project.tagline}
              </p>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
                {project.description}
              </p>
              <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-2">
                {project.stack.map((tech) => (
                  <li key={tech} className="text-xs tracking-wide text-muted/80">
                    {tech}
                  </li>
                ))}
              </ul>
            </a>
          </FadeIn>
        ))}

        {others.length > 0 && (
          <Stagger className="mt-6">
            {others.map((project) => (
              <StaggerItem key={project.name}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-4 border-t border-border py-10 transition-colors sm:flex-row sm:items-end sm:justify-between"
                >
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-foreground transition-colors group-hover:text-accent md:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-muted">{project.tagline}</p>
                    <p className="mt-3 max-w-xl text-sm text-muted/80">
                      {project.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                      {project.stack.map((tech) => (
                        <li key={tech} className="text-xs text-muted/70">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm text-muted transition-colors group-hover:text-accent">
                    Visitar
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  );
}
