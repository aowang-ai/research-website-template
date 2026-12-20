import { ArrowUp, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ProfileSection } from "@/components/profile-section";
import { Publications } from "@/components/publications";
import { Awards } from "@/components/awards";
import { OpenSource } from "@/components/open-source";
import { PortfolioEntry } from "@/components/portfolio-entry";
import { Timelines } from "@/components/timeline-entry";
import { News } from "@/components/news-entry";
import { portfolioData } from "@/data/portfolio";
import { newsData } from "@/data/news";
import { aboutMe } from "@/data/aboutme";
import { sections } from "@/data/section-order";

const visibleSections = sections.filter(({ id }) => id !== "news" || newsData.length > 0);

function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-heading">
      <Timelines />
      {portfolioData.length > 0 && (
        <details className="archive">
          <summary>
            Earlier projects <ChevronDown size={16} />
          </summary>
          {portfolioData.map((project) => (
            <PortfolioEntry key={project.title} portfolio={project} />
          ))}
        </details>
      )}
    </section>
  );
}

const content = {
  about: ProfileSection,
  news: News,
  publications: Publications,
  "open-source": OpenSource,
  experience: Experience,
  awards: Awards,
};

export default function Home() {
  return (
    <>
      <a className="skip" href="#publications">
        Skip to publications
      </a>
      <SiteHeader sections={visibleSections} />
      <main className="wrap">
        {visibleSections.map(({ id }) => {
          const Section = content[id];
          return <Section key={id} />;
        })}
      </main>
      <footer className="wrap">
        <div>
          <h2>Get in touch</h2>
          <p>I’m happy to discuss research and collaborations.</p>
          <div className="emails">
            <a href={"mailto:" + aboutMe.email}>{aboutMe.email}</a>
            <a href={"mailto:" + aboutMe.secondaryEmail}>{aboutMe.secondaryEmail}</a>
          </div>
        </div>
        <div className="credits">
          <span>
            © {new Date().getFullYear()} {aboutMe.name}
          </span>
          <a href="#about">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </footer>
    </>
  );
}
