"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Download, MessageCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { fadeUp, stagger } from "@/components/motion/reveal";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative flex min-h-dvh flex-col justify-end px-6 pb-16 pt-28 md:px-8 md:pb-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-medium tracking-[0.2em] text-accent uppercase"
          >
            {profile.role}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-display text-[clamp(2.75rem,12vw,7.5rem)] leading-[0.9] font-extrabold tracking-tight text-foreground"
          >
            {profile.name.split(" ")[0].toUpperCase()}
            <br />
            <span className="text-muted/90">
              {profile.name.split(" ").slice(1).join(" ").toUpperCase()}
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-xl text-lg leading-relaxed text-muted md:text-xl"
          >
            {profile.headline} Foco em{" "}
            {profile.focus.slice(0, -1).join(", ")} e{" "}
            {profile.focus[profile.focus.length - 1]}.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <a
              href="#projetos"
              className="group inline-flex items-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-background transition-transform duration-300 hover:translate-y-[-2px]"
            >
              Ver projetos
              <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href={profile.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-accent/40 bg-accent/10 px-5 py-3 text-sm font-medium text-accent transition-colors duration-300 hover:border-accent hover:bg-accent/15"
            >
              <MessageCircle className="size-4" />
              WhatsApp
            </a>
            <a
              href={profile.contact.resume}
              download="Curriculo-Vinicius-Pacheco.pdf"
              className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <Download className="size-4" />
              Currículo
            </a>
            <div className="ml-0 flex items-center gap-3 md:ml-2">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted transition-colors hover:text-accent"
              >
                <GithubIcon className="size-5" />
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted transition-colors hover:text-accent"
              >
                <LinkedinIcon className="size-5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
