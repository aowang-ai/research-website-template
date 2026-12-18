import { ArrowUp, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { ProfileSection } from "@/components/profile-section";
import { Publications } from "@/components/publications";
import { Awards } from "@/components/awards";
import { OpenSource } from "@/components/open-source";
import { PortfolioEntry } from "@/components/portfolio-entry";
import { TimelineEntry } from "@/components/timeline-entry";
import { NewsEntry } from "@/components/news-entry";
import { timelineData } from "@/data/timeline";
import { portfolioData } from "@/data/portfolio";
import { newsData } from "@/data/news";
import { aboutMe } from "@/data/aboutme";
import { sections } from "@/data/section-order";

function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Experience &amp; Education</h2>
      <ul>
        {timelineData.map((item) => (
          <TimelineEntry key={item.organization + item.start} item={item} />
        ))}
      </ul>
      <p className="service">{aboutMe.service}</p>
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
      <SiteHeader />
      <main className="wrap">
        {sections.map(({ id }) => {
          const Section = content[id];
          return <Section key={id} />;
        })}
        {newsData.length > 0 && (
          <section className="section">
            <h2>News</h2>
            {newsData.map((news) => (
              <NewsEntry key={news.title} news={news} />
            ))}
          </section>
        )}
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
