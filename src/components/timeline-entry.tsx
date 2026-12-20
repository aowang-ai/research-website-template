"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  BriefcaseBusiness,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import {
  academicTimeline,
  formatMonth,
  internshipTimeline,
  type TimelineItem,
} from "@/data/timeline";

function TimelineEntry({ item, active }: { item: TimelineItem; active: boolean }) {
  const { organization, start, end, logoUrl, url, title, team, advisor, advisorUrl, description } =
    item;
  return (
    <li className="position" data-active={active}>
      <div className="milestone">
        <Image src={logoUrl} width={36} height={36} alt="" />
      </div>
      <div className="date">
        <time dateTime={start}>{formatMonth(start)}</time> –{" "}
        {end ? <time dateTime={end}>{formatMonth(end)}</time> : <span>Present</span>}
      </div>
      <h4>{url ? <a href={url}>{organization}</a> : organization}</h4>
      <p>{title}</p>
      {team && <p>{team}</p>}
      {advisor && (
        <p>
          Advised by <a href={advisorUrl}>Prof. {advisor}</a>
        </p>
      )}
      {description && <p className="role-detail">{description}</p>}
    </li>
  );
}

function Timeline({
  type,
  showDetails,
}: {
  type: "academic" | "internships";
  showDetails: boolean;
}) {
  const academic = type === "academic";
  const title = academic ? "Education & Research" : "Internships";
  const items = academic ? academicTimeline : internshipTimeline;
  const Icon = academic ? GraduationCap : BriefcaseBusiness;
  const track = useRef<HTMLOListElement>(null);
  const [page, setPage] = useState({ first: 0, last: 0 });

  useEffect(() => {
    const list = track.current!;
    function measure() {
      const step = list.children[0].getBoundingClientRect().width;
      if (!step) return;
      const last = Math.round((list.scrollWidth - list.clientWidth) / step);
      const first = Math.max(0, Math.min(last, Math.round(list.scrollLeft / step)));
      setPage((prev) => (prev.first === first && prev.last === last ? prev : { first, last }));
    }
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", measure);
    };
  }, []);

  function moveTo(index: number) {
    const list = track.current!;
    list.scrollTo({ left: index * list.children[0].getBoundingClientRect().width });
  }

  return (
    <div className="timeline-group" data-details={showDetails}>
      <div className="timeline-label">
        <h3 id={type + "-heading"}>
          <Icon size={19} aria-hidden="true" />
          {title}
        </h3>
        {page.last > 0 && (
          <div className="timeline-controls">
            <button
              type="button"
              aria-controls={type}
              aria-label={"Previous " + title}
              disabled={page.first === 0}
              onClick={() => moveTo(page.first - 1)}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-controls={type}
              aria-label={"Next " + title}
              disabled={page.first === page.last}
              onClick={() => moveTo(page.first + 1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
      <div className="timeline-picker">
        {items.map(({ organization, start, logoUrl, title }, index) => (
          <div className="milestone" key={organization + start}>
            <button
              type="button"
              aria-controls={type}
              aria-label={organization + ", " + title + ", " + formatMonth(start)}
              aria-pressed={page.first === index}
              onClick={() => moveTo(index)}
            >
              <Image src={logoUrl} alt="" width={36} height={36} />
              <span>{start.slice(0, 4)}</span>
            </button>
          </div>
        ))}
      </div>
      <ol id={type} aria-labelledby={type + "-heading"} ref={track} className="timeline">
        {items.map((item, index) => (
          <TimelineEntry
            key={item.organization + item.start}
            item={item}
            active={index === page.first}
          />
        ))}
      </ol>
    </div>
  );
}

export function Timelines() {
  const [showDetails, setShowDetails] = useState(false);
  return (
    <>
      <div className="experience-header">
        <h2 id="experience-heading">Experience</h2>
        <button
          type="button"
          className="section-action"
          onClick={() => setShowDetails(!showDetails)}
          aria-expanded={showDetails}
          aria-controls="academic internships"
        >
          {showDetails ? "Hide details" : "Show details"} <ChevronDown size={16} />
        </button>
      </div>
      <Timeline type="academic" showDetails={showDetails} />
      <Timeline type="internships" showDetails={showDetails} />
    </>
  );
}
