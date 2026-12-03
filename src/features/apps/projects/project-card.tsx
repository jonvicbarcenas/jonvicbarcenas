import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "./projects.types";

export function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;

  return (
    <article className={`project-card ${project.image ? "has-media" : ""}`}>
      {project.image ? (
        <div className="project-media">
          <Image src={project.image} alt={`${project.title} preview`} fill sizes="(max-width: 800px) 90vw, 360px" />
          <span className={`project-status ${project.statusTone}`}><span />{project.status}</span>
        </div>
      ) : null}

      <div className="project-card-body">
        <div className="project-heading">
          <span className={`mini-app-icon ${project.statusTone === "production" ? "app-files" : "app-stack"}`}><Icon aria-hidden="true" /></span>
          <div><h3>{project.title}</h3><p>{project.meta}</p></div>
          {project.image ? null : <span className={`project-status inline ${project.statusTone}`}><span />{project.status}</span>}
        </div>
        <p>{project.description}</p>
        <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="project-actions">
          {project.liveHref ? <a className="suggested-action small" href={project.liveHref} target="_blank" rel="noreferrer">Live app <ArrowUpRight /></a> : null}
          {project.href ? <a className="standard-action small" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel}<ArrowUpRight /></a> : <span className="project-private">Private client work — no public repo</span>}
        </div>
      </div>
    </article>
  );
}
