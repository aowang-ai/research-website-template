"use client";

import { useEffect, useState } from "react";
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

  // A News link may point to a paper hidden by the current author filter.
  useEffect(() => {
    function revealPaper() {
      const id = window.location.hash.slice(1);
      if (!id || document.getElementById(id)) return;
      if (!views.Selected.some((paper) => paper.id === id)) return;
      setView("Selected");
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    }
    window.addEventListener("hashchange", revealPaper);
    return () => window.removeEventListener("hashchange", revealPaper);
  }, []);

  function selectView(next: View) {
    // Do not keep a paper fragment in the URL after filtering that paper out.
    const id = window.location.hash.slice(1);
    if (
      id &&
      views[view].some((paper) => paper.id === id) &&
      !views[next].some((paper) => paper.id === id)
    ) {
      window.history.replaceState(window.history.state, "", "#publications");
    }
    setView(next);
  }

  const publications = views[view].filter((paper) => !isManuscript(paper));
  const manuscripts = views[view].filter(isManuscript);
  return (
    <section id="publications" className="section" aria-labelledby="papers-heading">
      <div className="paper-header">
        <h2 id="papers-heading">Publications</h2>
        <div className="filters" role="group" aria-label="Filter publications">
          {(Object.keys(views) as View[]).map((label) => (
            <button
              key={label}
              type="button"
              aria-pressed={label === view}
              aria-controls="paper-list"
              onClick={() => selectView(label)}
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
