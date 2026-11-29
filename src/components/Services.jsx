import { BookOpenCheck, UsersRound } from "lucide-react";
import { services } from "../siteConfig";
import "../css/AcademicBackground.css";
import "../css/Services.css";

export default function Services() {
  return (
    <section className="academic-section services-section" id="services" aria-labelledby="services-heading">
      <h2 className="card-title" id="services-heading">Services</h2>
      <div className="services-group">
        <h3 className="services-group-title">Academic Services</h3>
        <ul className="academic-list awards-list">
          {services.academic.map((item) => (
            <li className="academic-item" key={item.organization}>
              <span className="honor-emblem" aria-hidden="true"><BookOpenCheck /></span>
              <div className="academic-details">
                <div className="academic-item-heading"><h3>{item.role}</h3></div>
                <p className="academic-subtitle">{item.organization}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="services-group">
        <h3 className="services-group-title">Social Services</h3>
        <ul className="academic-list education-path">
          {services.social.map((item) => (
            <li className="academic-item" key={item.organization}>
              <span className="school-emblem" aria-hidden="true"><UsersRound /></span>
              <div className="academic-details">
                <div className="academic-item-heading"><h3>{item.organization}</h3></div>
                <div className="education-meta">
                  <span className="education-degree">{item.role}</span>
                  <span className="education-period">{item.period}</span>
                </div>
                {item.description && <p className="academic-description">{item.description}</p>}
              </div>
              {item.location && <span className="academic-location">{item.location}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
