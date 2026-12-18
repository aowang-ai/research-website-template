import type { Portfolio } from "@/data/portfolio";

export function PortfolioEntry({ portfolio }: { portfolio: Portfolio }) {
  return (
    <article className="previous-project">
      <h3>{portfolio.title}</h3>
      <p>{portfolio.description}</p>
      {portfolio.technologies && <small>{portfolio.technologies.join(" · ")}</small>}
    </article>
  );
}
