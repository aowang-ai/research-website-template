import { internships, researchPositions, type Experience } from "./experience";
import { educationData } from "./education";

export interface TimelineItem {
  start: string;
  end?: string;
  title: string;
  shortName: string;
  shortTitle?: string;
  team?: string;
  organization: string;
  logoUrl: string;
  url?: string;
  description?: string;
  advisor?: string;
  advisorUrl?: string;
}

function position({ company, companyUrl, ...rest }: Experience): TimelineItem {
  return { ...rest, organization: company, url: companyUrl };
}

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

function oldestFirst(a: TimelineItem, b: TimelineItem) {
  return a.start.localeCompare(b.start);
}

export const academicTimeline = [...degrees, ...researchPositions.map(position)].sort(oldestFirst);
export const internshipTimeline = internships.map(position).sort(oldestFirst);
