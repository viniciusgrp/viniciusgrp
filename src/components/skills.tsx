"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/reveal";
import {
  areaLabel,
  coreSkills,
  moreSkills,
  type CoreSkill,
} from "@/data/skills";

const areaAccent: Record<CoreSkill["area"], string> = {
  front: "bg-accent",
  back: "bg-sky-400",
  data: "bg-amber-300",
  ops: "bg-violet-300",
};

export function Skills() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="stack" className="relative px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <h2 className="font-display text-sm font-semibold tracking-[0.2em] text-accent uppercase">
            Stack
          </h2>
          <p className="mt-4 max-w-md text-muted">
            O núcleo do que uso para entregar produto - do front ao deploy.
          </p>
        </FadeIn>

        <Stagger className="mt-12 flex flex-wrap gap-3">
          {coreSkills.map((skill) => (
            <StaggerItem key={skill.name}>
              <span className="group inline-flex items-center gap-2.5 border border-border/80 bg-surface/60 px-4 py-2.5 backdrop-blur-sm transition-all duration-300 hover:border-accent/50 hover:bg-surface">
                <span
                  className={`size-1.5 rounded-full ${areaAccent[skill.area]} opacity-80 transition-transform duration-300 group-hover:scale-125`}
                />
                <span className="font-display text-sm font-semibold tracking-wide text-foreground">
                  {skill.name}
                </span>
                <span className="text-[10px] tracking-wider text-muted uppercase">
                  {areaLabel[skill.area]}
                </span>
              </span>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeIn className="mt-10">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            {expanded ? "Recolher stack" : "Ver stack completa"}
            <ChevronDown
              className={`size-4 transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </FadeIn>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="more"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-10 grid gap-10 border-t border-border/60 pt-10 sm:grid-cols-2 lg:grid-cols-4">
                {moreSkills.map((group) => (
                  <div key={group.title}>
                    <h3 className="font-display text-sm font-semibold text-foreground">
                      {group.title}
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="border border-border/50 px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent/40 hover:text-foreground"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
