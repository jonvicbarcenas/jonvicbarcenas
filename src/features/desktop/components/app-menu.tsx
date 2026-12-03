"use client";

import { BriefcaseBusiness, Clock3, Download, FileText, GitBranch, LayoutGrid, Lock, Mail, MessageSquareText, Search, Settings, Star, X } from "lucide-react";
import Image from "next/image";
import { useMemo, useState, type RefObject } from "react";
import { PROJECTS, projectSearchText } from "@/features/apps/projects/projects.data";
import { STACK_SECTIONS, stackSearchText } from "@/features/apps/stack/stack.data";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "@/lib/links";
import { APP_META } from "../desktop.data";
import type { AppSearchResult, WindowId } from "../desktop.types";

type AppMenuProps = {
  query: string;
  setQuery: (value: string) => void;
  searchRef: RefObject<HTMLInputElement | null>;
  recent: WindowId[];
  onLaunch: (result: AppSearchResult) => void;
  onLock: () => void;
  onSettings: () => void;
  onClose: () => void;
};

const FAVORITES: WindowId[] = ["about", "projects", "terminal", "contact"];

const appResult = (id: WindowId): AppSearchResult => {
  const app = APP_META.find((item) => item.id === id)!;
  return { id: app.id, label: app.title, detail: app.description, icon: app.icon, className: app.className, kind: "app" };
};

const projectResults = (): AppSearchResult[] =>
  PROJECTS.map((project) => ({ id: "projects", label: project.title, detail: project.meta, icon: project.icon, className: "app-files", kind: "project" }));

const techResults = (): AppSearchResult[] =>
  STACK_SECTIONS.flatMap((section) => section.items).map((item) => ({ id: "stack", label: item.name, detail: `${item.level} · ${item.description}`, icon: item.icon, className: "app-stack", kind: "tech" }));

/** Destinations outside the desktop, with the words people actually search for. */
const LINKS: (AppSearchResult & { terms: string })[] = [
  { id: "about", kind: "link", label: "Resume", detail: "Open my CV (Google Drive)", icon: FileText, className: "app-pdf", href: RESUME_URL, terms: "resume cv curriculum vitae pdf download hire hiring" },
  { id: "contact", kind: "link", label: "Email me", detail: EMAIL, icon: Mail, className: "app-link", href: `mailto:${EMAIL}`, terms: "email mail contact message hire reach" },
  { id: "about", kind: "link", label: "GitHub", detail: "github.com/jonvicbarcenas", icon: GitBranch, className: "app-link", href: GITHUB_URL, terms: "github git code repos repositories source" },
  { id: "about", kind: "link", label: "LinkedIn", detail: "linkedin.com/in/jonvicbarcenas", icon: BriefcaseBusiness, className: "app-link", href: LINKEDIN_URL, terms: "linkedin profile network hire" },
];

const linkMatches = (q: string) =>
  LINKS.filter((link) => `${link.label} ${link.terms}`.toLowerCase().includes(q)).map((link): AppSearchResult => ({ id: link.id, kind: link.kind, label: link.label, detail: link.detail, icon: link.icon, className: link.className, href: link.href }));

type Category = { id: string; label: string; icon?: typeof Star; items: () => AppSearchResult[] };

export function AppMenu({ query, setQuery, searchRef, recent, onLaunch, onLock, onSettings, onClose }: AppMenuProps) {
  const [category, setCategory] = useState("favorites");

  const categories = useMemo<Category[]>(() => [
    { id: "favorites", label: "Favorites", icon: Star, items: () => FAVORITES.map(appResult) },
    { id: "recent", label: "Recently Used", icon: Clock3, items: () => (recent.length ? recent : (["about"] as WindowId[])).map(appResult) },
    { id: "all", label: "All Applications", icon: LayoutGrid, items: () => APP_META.map((app) => appResult(app.id)) },
    ...(["about", "projects", "stack", "experience", "contact", "terminal"] as WindowId[]).map((id) => APP_META.find((app) => app.id === id)!).map((app) => ({
      id: app.id,
      label: app.category,
      items: () => {
        if (app.id === "projects") return [appResult("projects"), ...projectResults()];
        if (app.id === "stack") return [appResult("stack"), ...techResults()];
        if (app.id === "about") return [appResult("about"), appResult("experience")];
        return [appResult(app.id)];
      },
    })),
  ], [recent]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return (categories.find((item) => item.id === category) ?? categories[0]).items();
    const apps = APP_META.filter((app) => `${app.title} ${app.subtitle} ${app.description} ${app.category}`.toLowerCase().includes(q)).map((app) => appResult(app.id));
    const projects = projectResults().filter((_, index) => projectSearchText(PROJECTS[index]).includes(q));
    const allTech = STACK_SECTIONS.flatMap((section) => section.items);
    const techs = techResults().filter((_, index) => stackSearchText(allTech[index]).includes(q));
    const links = linkMatches(q);
    // An app whose name starts with the query wins; otherwise links lead, so "resume" + Enter opens the CV.
    const leading = apps.filter((app) => app.label.toLowerCase().startsWith(q));
    const restApps = apps.filter((app) => !leading.includes(app));
    return [...leading, ...links, ...restApps, ...projects, ...techs];
  }, [query, category, categories]);

  return (
    <section className="app-menu" aria-label="Applications menu">
      <header className="app-menu-head">
        <Image src="/image.jpg" alt="" width={40} height={40} />
        <div>
          <strong>Jon Vic Barcenas</strong>
          <span>Junior full-stack developer</span>
        </div>
        <nav aria-label="Session">
          <button type="button" onClick={onSettings} title="Settings Manager" aria-label="Settings"><Settings /></button>
          <button type="button" onClick={onLock} title="Lock Screen" aria-label="Lock screen"><Lock /></button>
          <button type="button" onClick={onClose} title="Close menu (Esc)" aria-label="Close menu"><X /></button>
        </nav>
      </header>

      <label className="app-menu-search">
        <Search aria-hidden="true" />
        <input ref={searchRef} type="search" onKeyDown={(event) => { if (event.key === "Enter" && results[0]) { event.preventDefault(); onLaunch(results[0]); } }} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects, tools, resume…" aria-label="Search the portfolio" />
        {query ? <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X /></button> : <kbd>Alt+F2</kbd>}
      </label>

      <div className="app-menu-body">
        <div className="app-menu-results" aria-live="polite">
          {query ? <p className="menu-results-label">{results.length} result{results.length === 1 ? "" : "s"} for “{query}”</p> : null}
          {results.length ? results.map((result, index) => {
            const Icon = result.icon;
            return (
              <button key={`${result.kind}-${result.label}-${index}`} type="button" onClick={() => onLaunch(result)} className={index === 0 && query ? "is-first" : ""}>
                <span className={`menu-app-icon ${result.className}`}><Icon aria-hidden="true" /></span>
                <span className="menu-app-text"><strong>{result.label}</strong><small>{result.detail}</small></span>
                {result.kind !== "app" ? <em>{result.kind}</em> : null}
              </button>
            );
          }) : (
            <div className="menu-empty">
              <Search aria-hidden="true" />
              <strong>Nothing matches “{query}”</strong>
              <span>Try a language like “react” or “kotlin”, or go straight to:</span>
              <div className="menu-empty-actions">
                <a href={RESUME_URL} target="_blank" rel="noreferrer"><FileText aria-hidden="true" />Resume</a>
                <button type="button" onClick={() => onLaunch(appResult("contact"))}><MessageSquareText aria-hidden="true" />Contact</button>
              </div>
            </div>
          )}
        </div>

        <nav className="app-menu-categories" aria-label="Categories">
          {categories.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.id} type="button" className={!query && category === item.id ? "is-selected" : ""} onMouseEnter={() => { if (!query) setCategory(item.id); }} onClick={() => { setQuery(""); setCategory(item.id); }}>
                {Icon ? <Icon aria-hidden="true" /> : <span className="cat-bullet" aria-hidden="true" />}
                {item.label}
              </button>
            );
          })}
          <span className="cat-sep" />
          <a href={RESUME_URL} target="_blank" rel="noreferrer"><Download aria-hidden="true" />Resume (CV)</a>
        </nav>
      </div>
    </section>
  );
}
