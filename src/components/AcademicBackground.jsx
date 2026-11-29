import { education, awards, isSectionVisible } from "../siteConfig";
import { Award, Crown, Landmark, Medal, Rocket, Sparkles, Trophy } from "lucide-react";
import "../css/AcademicBackground.css";

const awardIcons = {
  award: Award,
  crown: Crown,
  medal: Medal,
  rocket: Rocket,
  sparkles: Sparkles,
  trophy: Trophy,
};

export default function AcademicBackground() {
  return <>
    {isSectionVisible(education) && <section className="academic-section" id="education" aria-labelledby="education-heading">
      <h2 className="card-title" id="education-heading">Education</h2>
      <ul className="academic-list education-path">
        {education.items.map((item, index) => <li className="academic-item" key={`${item.institution}-${index}`}>
          <span className="school-emblem" aria-hidden="true"><Landmark /></span>
          <div className="academic-details">
            <div className="academic-item-heading"><h3>{item.institution}</h3></div>
            <div className="education-meta">{item.degree && <span className="education-degree">{item.degree}</span>}{item.period && <span className="education-period">{item.period}</span>}</div>
            {item.field && <p className="academic-subtitle">{item.field}</p>}
            {item.description && <p className="academic-description">{item.description}</p>}
          </div>
          {item.location && <span className="academic-location">{item.location}</span>}
        </li>)}
      </ul>
    </section>}
    {isSectionVisible(awards) && <section className="academic-section awards-section" id="awards" aria-labelledby="awards-heading">
      <h2 className="card-title" id="awards-heading">Honors & Awards</h2>
      <ul className="award-windows">
        {awards.items.map((item, index) => {
          const Icon = awardIcons[item.icon] || Trophy;
          const badge = item.badge || item.year;
          return <li className="award-window" key={`${item.title}-${index}`}>
            <div className="award-window-top">
              <span className="award-window-dots" aria-hidden="true"><i /><i /><i /></span>
              {badge && <span className="award-badge">{badge}</span>}
            </div>
            <div className="award-window-main">
              <span className={`award-icon award-icon-${item.icon || "trophy"}`} aria-hidden="true"><Icon /></span>
              <div className="award-window-copy">
                <h3>{item.title}</h3>
                {item.organization && <p>{item.organization}</p>}
              </div>
            </div>
            {item.description && <p className="award-window-note">{item.description}</p>}
          </li>;
        })}
      </ul>
    </section>}
  </>;
}
