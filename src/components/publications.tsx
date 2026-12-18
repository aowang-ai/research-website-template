"use client";

import { useState } from "react";
import { isFirstAuthor, publicationData, type Publication } from "@/data/publication";
import { PublicationEntry } from "./publication-entry";

function isManuscript(paper: Publication) {
  return paper.status === "Under Review" || paper.status === "Manuscript";
}

const views = {
  Selected: publicationData.filter((paper) => paper.selected),
  "First author": publicationData.filter(isFirstAuthor),
  All: publicationData,
};
type View = keyof typeof views;

export function Publications() {
  const [view, setView] = useState<View>("Selected");
  const publications = views[view].filter((paper) => !isManuscript(paper));
  const manuscripts = views[view].filter(isManuscript);
  return (
    <section id="publications" className="section" aria-labelledby="papers-heading">
      <div className="paper-header">
        <div>
          <h2 id="papers-heading">Publications</h2>
          <p className="highlight">
            Four papers accepted at <strong>ICLR 2027</strong>, two as first author.
          </p>
        </div>
        <div className="filters" role="group" aria-label="Filter publications">
          {(Object.keys(views) as View[]).map((label) => (
            <button
              key={label}
              type="button"
              aria-pressed={label === view}
              aria-controls="paper-list"
              onClick={() => setView(label)}
            >
              {label}
              {label === "All" && " (" + views.All.length + ")"}
            </button>
          ))}
        </div>
      </div>
      <span className="sr-only" role="status">
        {views[view].length} papers shown
      </span>
      <div id="paper-list">
        {publications.map((paper) => (
          <PublicationEntry key={paper.title} publication={paper} />
        ))}
        {manuscripts.length > 0 && (
          <>
            <h3 className="manuscripts">Manuscripts</h3>
            {manuscripts.map((paper) => (
              <PublicationEntry key={paper.title} publication={paper} />
            ))}
          </>
        )}
      </div>
    </section>
  );
}
