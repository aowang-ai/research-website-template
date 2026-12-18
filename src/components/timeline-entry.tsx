import Image from "next/image";
import { formatMonth, type TimelineItem } from "@/data/timeline";

export function TimelineEntry({ item }: { item: TimelineItem }) {
  const { organization, start, end, logoUrl, url, title, advisor, advisorUrl, description } = item;
  return (
    <li className="position">
      <Image src={logoUrl} width={36} height={36} alt="" />
      <div>
        <h3>{url ? <a href={url}>{organization}</a> : organization}</h3>
        <p>
          {title}
          {advisor && (
            <>
              {" "}
              · Advised by Prof. <a href={advisorUrl}>{advisor}</a>
            </>
          )}
        </p>
        {description && <p className="role-detail">{description}</p>}
      </div>
      <span className="date">
        <time dateTime={start}>{formatMonth(start)}</time> –{" "}
        {end ? <time dateTime={end}>{formatMonth(end)}</time> : "Present"}
      </span>
    </li>
  );
}
