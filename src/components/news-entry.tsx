import { ChevronDown } from "lucide-react";
import { newsData, type NewsItem } from "@/data/news";
import { formatMonth } from "@/data/timeline";
import { NewsIcon } from "./news-icon";

const recentCount = 3;

function Updates({ items }: { items: NewsItem[] }) {
  return (
    <ul className="news-list">
      {items.map(({ date, kind, content }, index) => (
        <li key={index} data-kind={kind}>
          <time dateTime={date}>{formatMonth(date)}</time>
          <NewsIcon kind={kind} />
          <p>
            {content.map((part) => {
              if (typeof part === "string") return part;
              if ("venue" in part) return <strong key={part.venue}>{part.venue}</strong>;
              if ("role" in part) {
                return (
                  <span key={part.role} className="first-author">
                    {part.role}
                  </span>
                );
              }
              return (
                <a key={part.href} href={part.href}>
                  {part.label}
                </a>
              );
            })}
          </p>
        </li>
      ))}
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
