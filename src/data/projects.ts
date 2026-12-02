export type Project = {
  name: string;
  tagline: string;
  description: string;
  href: string;
  stack: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Horário Certo",
    tagline: "Agendamento e gestão para negócios de hora marcada",
    description:
      "Plataforma de agendamento e gestão para barbearias, salões e pequenos negócios.",
    href: "https://horariocerto.app",
    stack: ["TypeScript", "React", "Supabase"],
    featured: true,
  },
  {
    name: "Tá Feito",
    tagline: "Tarefas pessoais e familiares, com gamificação",
    description:
      "Aplicativo mobile de gerenciamento de tarefas pessoais e familiares com gamificação (Expo / React Native e Supabase).",
    href: "https://github.com/viniciusgrp/TaFeito",
    stack: ["TypeScript", "Expo", "React Native", "Supabase"],
    featured: true,
  },
  {
    name: "Edusense",
    tagline: "Aprendizagem corporativa e gestão de habilidades",
    description:
      "Plataforma de aprendizagem corporativa e gestão de habilidades.",
    href: "https://www.edusense.com.br",
    stack: ["JavaScript", "Node.js", "Angular", "Vue"],
    featured: true,
  },
];
