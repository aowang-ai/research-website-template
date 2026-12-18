import { experienceData } from "./experience";
import { educationData } from "./education";

export interface TimelineItem {
  start: string;
  end?: string;
  title: string;
  organization: string;
  logoUrl: string;
  url?: string;
  description?: string;
  advisor?: string;
  advisorUrl?: string;
}

// Each role is maintained once, in experience.ts or education.ts.
const positions = experienceData.map(({ company, companyUrl, team, title, ...rest }) => ({
  ...rest,
  organization: company,
  url: companyUrl,
  title: team ? title + ", " + team : title,
}));
const degrees = educationData.map(({ institution, institutionUrl, degree, ...rest }) => ({
  ...rest,
  organization: institution,
  url: institutionUrl,
  title: degree,
}));

export function formatMonth(date: string, month: "long" | "short" = "short") {
  return new Date(date + "-01T00:00:00Z").toLocaleDateString("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month,
  });
}

export const timelineData: TimelineItem[] = [...positions, ...degrees].sort((a, b) =>
  b.start.localeCompare(a.start),
);
