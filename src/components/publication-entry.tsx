import Image from "next/image";
import { PaperFigure } from "./paper-figure";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, FileText } from "lucide-react";
import { aboutMe } from "@/data/aboutme";
import { isFirstAuthor, type Publication } from "@/data/publication";

function AuthorList({ authors }: { authors: string }) {
  const [expanded, setExpanded] = useState(false);
  const names = authors.split(", ");
  const longList = names.length > 9;
  const visible =
    longList && !expanded
      ? names.reduce<string[]>((list, name, i) => {
          if (i < 2 || i === names.length - 1 || name === aboutMe.name) list.push(name);
          else if (list.at(-1) !== "…") list.push("…");
          return list;
        }, [])
      : names;
  return (
    <p className="authors">
      {visible.map((name, index) => (
        <span key={index}>
          {index !== 0 && (name === "…" || visible[index - 1] === "…" ? " " : ", ")}
          {name === aboutMe.name ? (
            <strong>{name}</strong>
          ) : (
            <span className="author-name">{name}</span>
          )}
        </span>
      ))}
      {longList && (
        <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
          {expanded ? "Show fewer" : "All " + names.length + " authors"}
          <ChevronDown size={13} />
        </button>
      )}
    </p>
  );
}

export function PublicationEntry({ publication }: { publication: Publication }) {
  const {
    title,
    authors,
    conference,
    year,
    paperUrl,
    arxivId,
    status,
    tldr,
    figure,
    detailImageUrl,
    abstract,
    institutions,
    rank,
    codeUrl,
    projectUrl,
    bibtex,
  } = publication;
  const isReview = paperUrl?.startsWith("https://openreview.net/forum?");
  const label = isReview ? "OpenReview" : "Paper";
  const titleUrl = arxivId ? "https://arxiv.org/abs/" + arxivId : paperUrl;
  const pdf = arxivId
    ? "https://arxiv.org/pdf/" + arxivId
    : isReview && paperUrl?.replace("/forum?", "/pdf?");
  const venue = [conference, year].filter(Boolean).join(" ");
  const published = status === "Accepted" || status === "Oral";

  return (
    <article id={publication.id} className={"paper" + (figure ? "" : " compact")}>
      {figure && <PaperFigure figure={figure} />}
      <div className="paper-content">
        <div className="paper-meta">
          {venue && <span className="venue">{venue}</span>}
          {isFirstAuthor(publication) && <span className="first-author">First author</span>}
          {status === "Accepted" && <span className="sr-only">Accepted</span>}
          {!published && <span>{status}</span>}
          {status === "Oral" && <span className="oral">Oral</span>}
        </div>
        <h3>{titleUrl ? <a href={titleUrl}>{title}</a> : title}</h3>
        {authors && <AuthorList authors={authors} />}
        {tldr && <p className="summary">{tldr}</p>}
        <div className="resource-links">
          {paperUrl && (
            <a href={paperUrl}>
              {label}
              <ArrowUpRight />
            </a>
          )}
          {pdf && (
            <a href={pdf}>
              <FileText />
              {arxivId ? "arXiv PDF" : "PDF"}
            </a>
          )}
          {projectUrl && (
            <a href={projectUrl}>
              Project
              <ArrowUpRight />
            </a>
          )}
          {codeUrl && (
            <a href={codeUrl}>
              Code
              <ArrowUpRight />
            </a>
          )}
          {bibtex && (
            <a href={bibtex}>
              BibTeX
              <ArrowUpRight />
            </a>
          )}
          {detailImageUrl && (
            <details className="abstract">
              <summary>
                Abstract &amp; {publication.detailLabel ?? "figure"} <ChevronDown />
              </summary>
              <div>
                <Image src={detailImageUrl} width={1200} height={600} alt={title + " overview"} />
                <p>{abstract}</p>
                {institutions && <small>{institutions.join(" · ")}</small>}
                {rank && <small>{rank}</small>}
              </div>
            </details>
          )}
        </div>
        {!figure && institutions && <small>{institutions.join(" · ")}</small>}
      </div>
    </article>
  );
}
