"use client";

import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Contact,
  Download,
  FolderCode,
  Home,
} from "lucide-react";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import type { WindowId } from "@/features/desktop/desktop.types";
import { PROJECTS } from "@/features/apps/projects/projects.data";
import { RESUME_URL } from "@/lib/links";
import { ContactApp } from "@/features/apps/contact/contact-app";
import { ExperienceApp } from "@/features/apps/experience/experience-app";

type AboutView = "overview" | "experience" | "contact";

type AboutAppProps = {
  openWindow: (id: WindowId) => void;
  formStatus: string;
  onContactSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

const VIEW_TABS = [
  { id: "overview" as const, label: "Overview", icon: Home },
  { id: "experience" as const, label: "Experience", icon: BriefcaseBusiness },
  { id: "contact" as const, label: "Contact", icon: Contact },
];

export function AboutApp({
  openWindow,
  formStatus,
  onContactSubmit,
}: AboutAppProps) {
  const [activeView, setActiveView] = useState<AboutView>("overview");

  return (
    <div className="about-layout">
      <aside className="app-sidebar">
        <div className="sidebar-profile">
          <Image src="/image.jpg" alt="Jon Vic Barcenas" width={72} height={72} priority />
          <strong>Jon Vic</strong>
          <span>jonvic@portfolio</span>
        </div>
        <nav aria-label="About sections">
          {VIEW_TABS.map((tab) => {
            const Icon = tab.icon;
            const selected = activeView === tab.id;
            return (
              <button key={tab.id} className={selected ? "is-selected" : ""} type="button" onClick={() => setActiveView(tab.id)} aria-current={selected ? "page" : undefined}>
                <Icon />{tab.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="about-main">
        <nav className="about-mobile-tabs" aria-label="About sections" role="tablist">
          {VIEW_TABS.map((tab) => {
            const Icon = tab.icon;
            const selected = activeView === tab.id;
            return (
              <button key={tab.id} type="button" role="tab" aria-selected={selected} className={selected ? "is-selected" : ""} onClick={() => setActiveView(tab.id)}>
                <Icon /><span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {activeView === "overview" ? <Overview openWindow={openWindow} /> : null}
        {activeView === "experience" ? <ExperienceApp /> : null}
        {activeView === "contact" ? <ContactApp status={formStatus} onSubmit={onContactSubmit} /> : null}
      </div>
    </div>
  );
}

function Overview({ openWindow }: { openWindow: (id: WindowId) => void }) {
  return (
    <div className="about-overview app-scroll">
      <section className="profile-hero">
        <div className="profile-copy">
          
          <h2>Jon Vic Barcenas</h2>
          <p className="profile-role">Junior full-stack developer <span>·</span> Cebu, Philippines <span>·</span> <em>Open to internships</em></p>
          <p className="profile-intro">I&apos;m a BSIT student at Cebu Institute of Technology – University, graduating in June 2027. I build web apps, backend services and small networked systems, and I host my projects on AWS and DigitalOcean. I&apos;m looking for internships in software engineering, QA and testing, cloud, or DevOps.</p>
          <div className="profile-actions">
            <button className="suggested-action" type="button" onClick={() => openWindow("projects")}><FolderCode />Explore projects</button>
            <a className="standard-action" href={RESUME_URL} target="_blank" rel="noreferrer"><Download />View resume</a>
          </div>
        </div>
        <div className="profile-portrait">
          <div className="portrait-ring"><Image src="/image.jpg" alt="Portrait of Jon Vic Barcenas" width={240} height={240} priority /></div>
          
        </div>
      </section>


      <section className="section-block">
        <div className="section-title">
          <h3>What I&apos;m working on</h3>
          <button type="button" onClick={() => openWindow("projects")}>All {PROJECTS.length} projects <ArrowRight /></button>
        </div>
        <ul className="work-list">
          {PROJECTS.slice(0, 3).map((project) => (
            <li key={project.title}>
              <a href={project.liveHref ?? project.href} target="_blank" rel="noreferrer">
                <div><strong>{project.title}</strong><p>{project.description}</p></div>
                <span className="work-meta">{project.meta}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
