"use client";

import { FadeIn, Stagger, StaggerItem } from "@/components/motion/reveal";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experiencia"
      className="border-t border-border/40 px-6 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <h2 className="font-display text-sm font-semibold tracking-[0.2em] text-accent uppercase">
            Experiência
          </h2>
          <p className="mt-4 max-w-lg text-muted">
            Trajetória em produtos de educação, logística, saúde ocupacional e
            mentoria.
          </p>
        </FadeIn>

        <Stagger className="mt-16">
          {experience.map((job, index) => (
            <StaggerItem key={job.company}>
              <article
                className={`grid gap-6 py-10 md:grid-cols-[minmax(0,220px)_1fr] md:gap-12 ${
                  index !== experience.length - 1 ? "border-b border-border/40" : ""
                }`}
              >
                <div>
                  <p className="text-sm text-muted">{job.period}</p>
                  <p className="mt-1 text-xs text-muted/70">{job.mode}</p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground md:text-2xl">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-accent">
                    {job.href ? (
                      <a
                        href={job.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline-offset-4 transition-colors hover:underline"
                      >
                        {job.company}
                      </a>
                    ) : (
                      job.company
                    )}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {job.description.map((line) => (
                      <li
                        key={line}
                        className="text-sm leading-relaxed text-muted md:text-base"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
