import { aboutMe } from "./aboutme";

export interface Education {
  start: string;
  end?: string;
  institution: string;
  degree: string;
  shortName: string;
  shortTitle?: string;
  logoUrl: string;
  institutionUrl?: string;
  advisor?: string;
  advisorUrl?: string;
}

export const educationData: Education[] = [
  {
    start: "2026-01",
    institution: "The Hong Kong University of Science and Technology",
    shortName: "HKUST",
    degree: "Ph.D. Student",
    institutionUrl: aboutMe.university.url,
    advisor: aboutMe.advisor.name,
    advisorUrl: aboutMe.advisor.url,
    logoUrl: "/logos/HKUST.png",
  },
  {
    start: "2024-09",
    end: "2025-09",
    institution: "Tongji University",
    shortName: "Tongji",
    degree: "Graduate Researcher, Vehicle Engineering",
    shortTitle: "Graduate Researcher",
    institutionUrl: "https://www.tongji.edu.cn/",
    logoUrl: "/logos/tongji.png",
  },
  {
    start: "2019-09",
    end: "2024-07",
    institution: "Tongji University",
    shortName: "Tongji",
    degree: "B.Eng. in Vehicle Engineering",
    shortTitle: "B.Eng.",
    institutionUrl: "https://www.tongji.edu.cn/",
    logoUrl: "/logos/tongji.png",
  },
];
