"use client";

import { FadeIn, Stagger, StaggerItem } from "@/components/motion/reveal";
import { profile } from "@/data/profile";

export function Education() {
  return (
    <section
      id="formacao"
      className="border-t border-border/40 px-6 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <h2 className="font-display text-sm font-semibold tracking-[0.2em] text-accent uppercase">
            Formação
          </h2>
        </FadeIn>

        <Stagger className="mt-16 space-y-0">
          {profile.education.map((item, index) => (
            <StaggerItem key={item.school}>
              <article
                className={`grid gap-2 py-8 md:grid-cols-[1fr_auto] md:items-baseline ${
                  index !== profile.education.length - 1
                    ? "border-b border-border"
                    : ""
                }`}
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {item.school}
                  </h3>
                  <p className="mt-1 text-muted">{item.course}</p>
                </div>
                <p className="text-sm text-muted">{item.period}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
