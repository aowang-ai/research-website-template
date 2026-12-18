import { Award, GraduationCap, Trophy } from "lucide-react";
import { awards } from "@/data/awards";

export function Awards() {
  return (
    <section id="awards" className="section" aria-labelledby="awards-heading">
      <h2 id="awards-heading">Honors &amp; Awards</h2>
      <ul className="honors">
        {awards.map(({ kind, name, event, periods }) => {
          const Icon = kind === "medal" ? Trophy : kind === "leadership" ? Award : GraduationCap;
          return (
            <li key={name}>
              <Icon aria-hidden="true" />
              <div>
                <h3>{name}</h3>
                {event && <p>{event}</p>}
              </div>
              <span className="date">{periods.join(" · ")}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
