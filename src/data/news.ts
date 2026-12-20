import { liAuto } from "./experience";
import { skydive, tokenDiet } from "./open-source";

export interface NewsItem {
  date: string;
  kind: "conference" | "code" | "journal" | "internship" | "talk";
  content: (
    string | { label: string; href: string } | { venue: string } | { role: "first author" }
  )[];
}

// Newest first. Dates are months of public updates, not conference dates.
export const newsData: NewsItem[] = [
  {
    date: "2026-12",
    kind: "conference",
    content: [
      "Four papers accepted at ",
      { venue: "ICLR 2027" },
      "! I’m ",
      { role: "first author" },
      " on ",
      { label: "IAC", href: "#iac" },
      " and ",
      { label: "Cartender", href: "#cartender" },
      ".",
    ],
  },
  {
    date: "2026-12",
    kind: "code",
    content: [
      "I’ve open-sourced ",
      { label: skydive.name, href: skydive.repo },
      " for real-time driving assistance and ",
      { label: tokenDiet.name, href: tokenDiet.repo },
      " for coding agents.",
    ],
  },
  {
    date: "2026-10",
    kind: "journal",
    content: [
      "Our ",
      { label: "survey of end-to-end autonomous driving", href: "#ge2ead" },
      " was accepted by ",
      { venue: "IJCV" },
      "! It covers over 200 papers.",
    ],
  },
  {
    date: liAuto.start,
    kind: "internship",
    content: [
      "I’m thrilled to join ",
      { label: liAuto.company, href: liAuto.companyUrl },
      " as an intern on the " + liAuto.team + " team.",
    ],
  },
  {
    date: "2026-05",
    kind: "talk",
    content: [
      { label: "CityWeave", href: "#cityweave" },
      " was selected for an oral presentation at ",
      { venue: "KDD 2026" },
      "!",
    ],
  },
];
