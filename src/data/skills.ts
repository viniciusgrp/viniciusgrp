export type CoreSkill = {
  name: string;
  area: "front" | "back" | "data" | "ops";
};

export type SkillGroup = {
  title: string;
  items: string[];
};

/** Stack principal - o que define o perfil */
export const coreSkills: CoreSkill[] = [
  { name: "TypeScript", area: "front" },
  { name: "Next.js", area: "front" },
  { name: "React", area: "front" },
  { name: "Node.js", area: "back" },
  { name: "Python", area: "back" },
  { name: "Nest.js", area: "back" },
  { name: "Prisma", area: "back" },
  { name: "PostgreSQL", area: "data" },
  { name: "MongoDB", area: "data" },
  { name: "Docker", area: "ops" },
  { name: "AWS", area: "ops" },
  { name: "Tailwind", area: "front" },
];

export const areaLabel: Record<CoreSkill["area"], string> = {
  front: "Front",
  back: "Back",
  data: "Dados",
  ops: "Ops",
};

/** Demais habilidades - reveladas no expandir */
export const moreSkills: SkillGroup[] = [
  {
    title: "Front-end",
    items: [
      "React Native",
      "Angular",
      "Vue",
      "Redux",
      "Context API",
      "Styled Components",
      "Material UI",
      "React Hook Form",
    ],
  },
  {
    title: "Back-end",
    items: ["Express.js", "Django", "TypeORM", "JWT", "Swagger"],
  },
  {
    title: "Bancos",
    items: ["MySQL", "MariaDB", "MS SQL Server", "Firebase"],
  },
  {
    title: "Ferramentas",
    items: ["Git", "GitHub", "Bitbucket", "Vercel", "Figma", "SCRUM", "Jira"],
  },
];
