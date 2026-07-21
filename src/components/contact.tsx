"use client";

import { ArrowUpRight, Download, Mail, MessageCircle, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { FadeIn } from "@/components/motion/reveal";
import { profile } from "@/data/profile";

export function Contact() {
  const { contact } = profile;

  return (
    <section
      id="contato"
      className="border-t border-border/40 px-6 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <h2 className="font-display text-sm font-semibold tracking-[0.2em] text-accent uppercase">
            Contato
          </h2>
          <p className="font-display mt-6 max-w-2xl text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            Vamos construir algo juntos?
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-background transition-transform duration-300 hover:translate-y-[-2px]"
            >
              <MessageCircle className="size-4" />
              Abrir WhatsApp
            </a>
            <a
              href={contact.resume}
              download="Curriculo-Vinicius-Pacheco.pdf"
              className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <Download className="size-4" />
              Baixar currículo
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-14 grid gap-6 sm:grid-cols-2">
          <a
            href={`mailto:${contact.email}`}
            className="group flex items-center justify-between border-b border-border py-5 transition-colors hover:border-accent"
          >
            <span className="flex items-center gap-3 text-foreground">
              <Mail className="size-4 text-accent" />
              {contact.email}
            </span>
            <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </a>
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between border-b border-border py-5 transition-colors hover:border-accent"
          >
            <span className="flex items-center gap-3 text-foreground">
              <MessageCircle className="size-4 text-accent" />
              WhatsApp · {contact.phone}
            </span>
            <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </a>
          <a
            href={contact.phoneHref}
            className="group flex items-center justify-between border-b border-border py-5 transition-colors hover:border-accent"
          >
            <span className="flex items-center gap-3 text-foreground">
              <Phone className="size-4 text-accent" />
              Ligar · {contact.phone}
            </span>
            <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </a>
          <a
            href={contact.resume}
            download="Curriculo-Vinicius-Pacheco.pdf"
            className="group flex items-center justify-between border-b border-border py-5 transition-colors hover:border-accent"
          >
            <span className="flex items-center gap-3 text-foreground">
              <Download className="size-4 text-accent" />
              Currículo (PDF)
            </span>
            <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between border-b border-border py-5 transition-colors hover:border-accent"
          >
            <span className="flex items-center gap-3 text-foreground">
              <LinkedinIcon className="size-4 text-accent" />
              LinkedIn
            </span>
            <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between border-b border-border py-5 transition-colors hover:border-accent"
          >
            <span className="flex items-center gap-3 text-foreground">
              <GithubIcon className="size-4 text-accent" />
              GitHub
            </span>
            <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
