import { liAuto } from "./experience";
import { skydive, tokenDiet } from "./open-source";

export interface NewsItem {
  date: string;
  kind: "paper" | "code" | "internship" | "talk";
  content: (string | { label: string; href: string })[];
}

// Newest first. Dates are months of public updates, not conference dates.
export const newsData: NewsItem[] = [
  {
    date: "2026-12",
    kind: "paper",
    content: [
      "ICLR 2027 accepted four of our papers. I’m the first author of ",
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
      "I open-sourced ",
      { label: skydive.name, href: skydive.repo },
      " for real-time driving assistance and ",
      { label: tokenDiet.name, href: tokenDiet.repo },
      " for coding agents.",
    ],
  },
  {
    date: "2026-10",
    kind: "paper",
    content: [
      "IJCV accepted our ",
      { label: "survey of end-to-end autonomous driving", href: "#ge2ead" },
      ", covering over 200 papers.",
    ],
  },
  {
    date: liAuto.start,
    kind: "internship",
    content: [
      "I joined ",
      { label: liAuto.company, href: liAuto.companyUrl },
      " as an intern on the " + liAuto.team + " team.",
    ],
  },
  {
    date: "2026-05",
    kind: "talk",
    content: [
      { label: "CityWeave", href: "#cityweave" },
      " was selected for an oral presentation at KDD 2026.",
    ],
  },
];
