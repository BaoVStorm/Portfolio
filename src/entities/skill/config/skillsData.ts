export const HIGH_PERCENT_SKILL = 88;

export type SkillDetail = {
  name: string;
  percent: number;
};

export type SkillCategory = {
  id: string;
  title: string;
  skills: SkillDetail[];
};

export const skillsData: SkillCategory[] = [
  {
    id: "programming-language",
    title: "programming language",
    // Same order as the CV "Languages" group (cv-generator master-profile.json → skills).
    skills: [
      { name: "javaScript, TypeScript", percent: 86 },
      { name: "go", percent: 78 },
      { name: "sql", percent: 86 },
      { name: "java", percent: 75 },
      { name: "python", percent: 82 },
      { name: "c, c++", percent: 92 },
      { name: "html, css", percent: 88 }
    ]
  },
  {
    id: "framework",
    title: "Framework, Cloud & Tools",
    skills: [
      { name: "Node.js, Express, GraphQL", percent: 86 },
      { name: "React, Vite, Tailwind CSS", percent: 82 },
      { name: "MySQL, MongoDB, Redis", percent: 82 },
      { name: "AWS (Lambda, SQS, S3)", percent: 78 },
      { name: "Docker, Kubernetes (Helm)", percent: 70 },
      { name: "Jest, Playwright", percent: 78 },
      { name: "Claude Code, MCP (AI agents)", percent: 88 }
    ]
  },
  {
    id: "soft-skill",
    title: "soft skill",
    skills: [
      { name: "creativity", percent: 87 },
      { name: "flexibility", percent: 87 },
      { name: "communication", percent: 69 }
    ]
  },
  {
    id: "hard-skill",
    title: "hard skill",
    skills: [
      { name: "Data Structures & Algorithms", percent: 92 },
      { name: "Math & Physics", percent: 97 },
      { name: "Design & UI/UX", percent: 90 }
    ]
  }
];
