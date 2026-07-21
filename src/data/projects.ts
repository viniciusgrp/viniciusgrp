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
    name: "Bora Marcar",
    tagline: "Agenda e gestão para barbearias e salões",
    description:
      "SaaS de agendamento e gestão: link público 24h, sinal antecipado anti no-show, comissões automáticas, fechamento de caixa e fidelização - tudo em um só sistema.",
    href: "https://boramarcar.com.br",
    stack: ["TypeScript", "Next.js", "Node.js", "Prisma"],
    featured: true,
  },
  {
    name: "Juntos",
    tagline: "O companheiro das suas finanças",
    description:
      "Aplicação de finanças pessoais para organizar a vida financeira com clareza e praticidade.",
    href: "https://juntos.viniciusgrp.com.br",
    stack: ["TypeScript", "Next.js", "Node.js"],
  },
];
