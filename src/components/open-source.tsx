import { ArrowUpRight, AudioLines, Github, SquareTerminal } from "lucide-react";
import { GitHubStars } from "./github-stars";
import { projects } from "@/data/open-source";

export function OpenSource() {
  return (
    <section id="open-source" className="section" aria-labelledby="project-heading">
      <h2 id="project-heading">Open Source</h2>
      <div className="projects">
        {projects.map(({ name, repo, url, description, linkLabel, snapshot }) => (
          <article key={repo}>
            <div className="project-title">
              <h3>
                {name === "Token-Diet" ? <SquareTerminal /> : <AudioLines />}
                <a href={repo}>{name}</a>
              </h3>
              <GitHubStars repo={repo} name={name} snapshot={snapshot} />
            </div>
            <p>{description}</p>
            <div className="resource-links">
              <a href={repo}>
                <Github />
                GitHub
              </a>
              <a href={url}>
                {linkLabel}
                <ArrowUpRight />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
