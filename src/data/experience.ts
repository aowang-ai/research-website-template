export interface Experience {
  start: string;
  end?: string;
  title: string;
  company: string;
  logoUrl: string;
  companyUrl?: string;
  team?: string;
  advisor?: string;
  advisorUrl?: string;
  description?: string;
}

export const liAuto = {
  start: "2026-06",
  title: "Intern",
  team: "Foundation Model Physical AI",
  company: "Li Auto",
  companyUrl: "https://www.lixiang.com/",
  logoUrl: "/logos/li-auto.ico",
};

export const sjtu = {
  start: "2025-06",
  title: "Research Assistant",
  company: "Shanghai Jiao Tong University",
  companyUrl: "https://www.sjtu.edu.cn/",
  logoUrl: "/logos/sjtu.png",
  advisor: "Zhipeng Zhang",
  advisorUrl: "https://zhipengzhang.cn",
  description:
    "Motion planning with reinforcement learning and world models at the Artificial Intelligence Institute.",
};

export const senseTime = {
  start: "2024-02",
  end: "2024-08",
  title: "Algorithm Research Intern",
  company: "SenseTime Research",
  team: "Fundamental Vision",
  description:
    "Designed driving scenarios in CARLA, processed simulation data, and trained UniAD models.",
  companyUrl: "https://www.sensetime.com",
  logoUrl: "/logos/sensetime.png",
};

export const researchPositions: Experience[] = [sjtu];

export const internships: Experience[] = [
  liAuto,
  senseTime,
  {
    start: "2024-01",
    end: "2024-02",
    title: "Short-term Intern",
    company: "SAIC Volkswagen",
    description: "Explored applications of AI to intelligent driving in the EHH department.",
    logoUrl: "/logos/volkswagen.png",
  },
];
