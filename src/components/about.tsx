"use client";

import { FadeIn } from "@/components/motion/reveal";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="sobre" className="px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_2fr] md:gap-20">
        <FadeIn>
          <h2 className="font-display text-sm font-semibold tracking-[0.2em] text-accent uppercase">
            Sobre
          </h2>
        </FadeIn>
        <FadeIn delay={0.08}>
          <p className="font-display text-2xl leading-snug font-medium text-foreground md:text-3xl md:leading-snug">
            {profile.summary}
          </p>
          <p className="mt-8 text-sm text-muted">{profile.location}</p>
        </FadeIn>
      </div>
    </section>
  );
}
