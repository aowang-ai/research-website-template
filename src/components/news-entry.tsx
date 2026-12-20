import { BriefcaseBusiness, ChevronDown, CodeXml, FileText, Presentation } from "lucide-react";
import { newsData, type NewsItem } from "@/data/news";
import { formatMonth } from "@/data/timeline";

const icons = { paper: FileText, code: CodeXml, internship: BriefcaseBusiness, talk: Presentation };
const recentCount = 3;

function Updates({ items }: { items: NewsItem[] }) {
  return (
    <ul className="news-list">
      {items.map(({ date, kind, content }, index) => {
        const Icon = icons[kind];
        return (
          <li key={index}>
            <time dateTime={date}>{formatMonth(date)}</time>
            <Icon size={17} aria-hidden="true" />
            <p>
              {content.map((part) =>
                typeof part === "string" ? (
                  part
                ) : (
                  <a key={part.href} href={part.href}>
                    {part.label}
                  </a>
                ),
              )}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

export function News() {
  return (
    <section className="section news" id="news" aria-labelledby="news-heading">
      <h2 id="news-heading">News</h2>
      <Updates items={newsData.slice(0, recentCount)} />
      {newsData.length > recentCount && (
        <details>
          <summary className="section-action">
            <span className="more">Show all {newsData.length}</span>
            <span className="less">Show less</span>
            <ChevronDown size={16} />
          </summary>
          <Updates items={newsData.slice(recentCount)} />
        </details>
      )}
    </section>
  );
}
