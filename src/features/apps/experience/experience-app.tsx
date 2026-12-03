import { ArrowUpRight, ExternalLink } from "lucide-react";
import { CERTIFICATIONS, EXPERIENCE } from "./experience.data";

export function ExperienceApp() {
  return (
    <div className="experience-app app-scroll">
      <header className="page-head">
        <h2>Experience &amp; education</h2>
        <p>Client work, team projects and study, newest first.</p>
      </header>

      <div className="timeline">
        {EXPERIENCE.map((item) => (
          <article key={item.title}>
            <div className="timeline-year">
              <span>{item.year}</span>
              <i />
            </div>
            <div className="timeline-card">
              <h3>{item.title}</h3>
              <h4>{item.subtitle}</h4>
              <p>{item.description}</p>
              {item.points ? <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul> : null}
              {item.href ? (
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.linkLabel ?? "Learn more"} <ExternalLink aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <section className="cert-section" aria-labelledby="certifications-heading">
        <h3 id="certifications-heading">Certifications</h3>
        <ul className="cert-list">
          {CERTIFICATIONS.map((cert) => {
            const body = (
              <>
                <div><strong>{cert.name}</strong><span>{cert.issuer}</span></div>
                <time>{cert.date}</time>
                {cert.href ? <ArrowUpRight aria-hidden="true" /> : <i aria-hidden="true" />}
              </>
            );
            return (
              <li key={cert.name}>
                {cert.href
                  ? <a href={cert.href} target="_blank" rel="noreferrer" aria-label={`${cert.name}, ${cert.issuer}, ${cert.date} — view credential`}>{body}</a>
                  : <div className="cert-row">{body}</div>}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
