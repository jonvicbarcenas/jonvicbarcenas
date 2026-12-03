"use client";

import { ArrowUpRight, Download, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { PROJECTS } from "@/features/apps/projects/projects.data";
import { EMAIL, GITHUB_URL, RESUME_URL } from "@/lib/links";

/** Quiet profile widget pinned to the desktop. Only real information. */
export function SystemMonitor({ hidden }: { hidden: boolean }) {
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const format = () =>
      setLocalTime(new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Manila" }).format(new Date()));
    const first = window.setTimeout(format, 0);
    const timer = window.setInterval(format, 30_000);
    return () => { window.clearTimeout(first); window.clearInterval(timer); };
  }, []);

  return (
    <aside className={`system-monitor ${hidden ? "is-hidden" : ""}`} aria-label="Profile summary">
      <p className="sm-host">Jon Vic Barcenas</p>
      <p className="sm-sub">Junior full-stack developer</p>
      <dl>
        <div><dt>Location</dt><dd>Cebu, Philippines</dd></div>
        <div><dt>Local time</dt><dd>{localTime || "—"}</dd></div>
        <div><dt>Studying</dt><dd>BSIT, CIT-U ’27</dd></div>
        <div><dt>Projects</dt><dd>{PROJECTS.length}</dd></div>
        <div><dt>Status</dt><dd className="sm-ok">Open to internships</dd></div>
      </dl>
      <nav className="sm-links" aria-label="Quick links">
        <a href={`mailto:${EMAIL}`}><Mail />Email</a>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer"><ArrowUpRight />GitHub</a>
        <a href={RESUME_URL} target="_blank" rel="noreferrer"><Download />Resume</a>
      </nav>
    </aside>
  );
}
