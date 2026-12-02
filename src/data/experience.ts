export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  mode: string;
  description: string[];
  href?: string;
};

export const experience: ExperienceItem[] = [
  {
    company: "Edusense",
    href: "https://www.edusense.com.br",
    role: "Desenvolvedor Full Stack",
    period: "Ago 2025 - Atual",
    mode: "Home office",
    description: [
      "Desenvolvimento Full Stack de plataforma de ensino LXP com JavaScript, Node, Angular e Vue.",
      "Participação no desenvolvimento inicial de uma plataforma de criação de cursos com IA.",
    ],
  },
  {
    company: "Redefrete",
    role: "Desenvolvedor Full Stack",
    period: "Mar 2025 - Jul 2025",
    mode: "Presencial - Barueri / Alphaville",
    description: [
      "Desenvolvimento Full Stack do sistema de logística interno.",
      "Next.js no front-end; Express, Prisma e MariaDB no back-end.",
    ],
  },
  {
    company: "ProSESMT",
    role: "Desenvolvedor Full Stack",
    period: "Jun 2024 - Mar 2025",
    mode: "Híbrido - Guarulhos",
    description: [
      "Software para gestão de clínicas, EPIs e SESMT com TypeScript, Next.js, React, Node, Python, Django, MS SQL Server, Material UI, Redux, Context API, Express, Vercel e AWS.",
      "Criação e manutenção de funcionalidades completas no front e no back, com foco em qualidade e desempenho.",
      "Colaboração na definição de requisitos e soluções técnicas em todo o ciclo de vida do software.",
    ],
  },
  {
    company: "GBM Tech & Control",
    role: "Desenvolvedor Full Stack",
    period: "Jan 2023 - Ago 2023",
    mode: "Home office",
    description: [
      "Sistemas de logística para empresas do Porto de Santos - módulos rodoviário, ferroviário e marítimo.",
      "Stack com React, Node.js, PostgreSQL, Express, MongoDB, Python, Django, Next.js e styled-components.",
      "Colaboração com Bitbucket e Trello para versionamento e gestão de projetos.",
    ],
  },
  {
    company: "Kenzie Academy Brasil",
    role: "Monitor",
    period: "Jul 2022 - Jan 2023",
    mode: "Meio período",
    description: [
      "Monitoria dos módulos 1 e 2 do curso, assistindo alunos iniciantes.",
      "Contato ativo, correção de atividades, canal de dúvidas, relatórios e aplicação de testes.",
    ],
  },
];
