"use client";

import Image from "next/image";
import { useState } from "react";
import { BriefcaseBusiness, ChevronDown, GraduationCap } from "lucide-react";
import {
  academicTimeline,
  formatMonth,
  internshipTimeline,
  type TimelineItem,
} from "@/data/timeline";

function Role({ item }: { item: TimelineItem }) {
  const { organization, url, title, team, advisor, advisorUrl, description } = item;
  return (
    <>
      <h4>{url ? <a href={url}>{organization}</a> : organization}</h4>
      <p>{title}</p>
      {team && <p>{team}</p>}
      {advisor && (
        <p>
          Advised by <a href={advisorUrl}>Prof. {advisor}</a>
        </p>
      )}
      {description && <p className="role-detail">{description}</p>}
    </>
  );
}

function Dates({ item: { start, end } }: { item: TimelineItem }) {
  return (
    <div className="date">
      <time dateTime={start}>{formatMonth(start)}</time>{" "}
      <span className="end-date">
        – {end ? <time dateTime={end}>{formatMonth(end)}</time> : <span>Present</span>}
      </span>
    </div>
  );
}

function Timeline({ type }: { type: "academic" | "internships" }) {
  const academic = type === "academic";
  const title = academic ? "Education & Research" : "Internships";
  const items = academic ? academicTimeline : internshipTimeline;
  const Icon = academic ? GraduationCap : BriefcaseBusiness;

  return (
    <div className="timeline-group" id={type + "-group"}>
      <h3 id={type + "-heading"} className="timeline-label">
        <Icon size={19} aria-hidden="true" />
        {title}
      </h3>
      <ol id={type} aria-labelledby={type + "-heading"} className="timeline">
        {items.map((item) => (
          <li className="position" key={item.organization + item.start}>
            <div className="milestone">
              <Image src={item.logoUrl} width={36} height={36} alt="" />
            </div>
            <Dates item={item} />
            <div className="position-full">
              <Role item={item} />
            </div>
            <div className="position-short">
              <h4>
                {item.url ? (
                  <a
                    href={item.url}
                    aria-label={
                      item.organization.startsWith(item.shortName)
                        ? item.organization
                        : `${item.shortName}, ${item.organization}`
                    }
                  >
                    {item.shortName}
                  </a>
                ) : (
                  item.shortName
                )}
              </h4>
              <p>{item.shortTitle ?? item.title}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="timeline-details">
        {items.map((item) => (
          <div key={item.organization + item.start}>
            <Dates item={item} />
            <Role item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Timelines() {
  const [showDetails, setShowDetails] = useState(false);
  return (
    <div className="timelines" data-details={showDetails}>
      <div className="experience-header">
        <h2 id="experience-heading">Experience</h2>
        <button
          type="button"
          className="section-action"
          onClick={() => setShowDetails(!showDetails)}
          aria-expanded={showDetails}
          aria-controls="academic-group internships-group"
        >
          {showDetails ? "Hide details" : "Show details"} <ChevronDown size={16} />
        </button>
      </div>
      <Timeline type="academic" />
      <Timeline type="internships" />
    </div>
  );
}
