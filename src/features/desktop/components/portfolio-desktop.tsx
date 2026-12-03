"use client";

import { Bell, Download, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AboutApp } from "@/features/apps/about/about-app";
import { ContactApp } from "@/features/apps/contact/contact-app";
import { ExperienceApp } from "@/features/apps/experience/experience-app";
import { PROJECTS, projectSearchText } from "@/features/apps/projects/projects.data";
import { ProjectsApp } from "@/features/apps/projects/projects-app";
import { STACK_SECTIONS, stackSearchText } from "@/features/apps/stack/stack.data";
import { StackApp } from "@/features/apps/stack/stack-app";
import { TerminalApp } from "@/features/apps/terminal/terminal-app";
import { EMAIL, RESUME_URL } from "@/lib/links";
import { APP_META, WALLPAPERS } from "../desktop.data";
import type { AppSearchResult, Wallpaper, WindowId } from "../desktop.types";
import { useWindowManager } from "../hooks/use-window-manager";
import { AppMenu } from "./app-menu";
import { CalendarPanel } from "./calendar-panel";
import { DesktopContextMenu } from "./desktop-context-menu";
import { DesktopWindow } from "./desktop-window";
import { LockScreen } from "./lock-screen";
import { QuickSettingsPanel } from "./quick-settings-panel";
import { SystemMonitor } from "./system-monitor";
import { TopPanel } from "./top-panel";

type SystemPanel = "calendar" | "quick" | null;

const DESKTOP_ICONS: { id: WindowId; label: string }[] = [
  { id: "about", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Tool Stack" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
  { id: "terminal", label: "Terminal" },
];

export function PortfolioDesktop() {
  const wm = useWindowManager();
  const { windows, focusedId, focusRequest, closeFocused, openWindow, raiseWindow, updateWindow, toggleDockApp, startDrag, moveDrag, stopDrag } = wm;
  const [locked, setLocked] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [panel, setPanel] = useState<SystemPanel>(null);
  const [menuQuery, setMenuQuery] = useState("");
  const [projectQuery, setProjectQuery] = useState("");
  const [stackQuery, setStackQuery] = useState("");
  const [now, setNow] = useState<Date | null>(null);
  const [formStatus, setFormStatus] = useState("");
  const [toast, setToast] = useState("Welcome! Open the menu at the top-left to look around.");
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [recent, setRecent] = useState<WindowId[]>([]);
  const [wallpaper, setWallpaper] = useState<Wallpaper>("abyss");
  const [nightLight, setNightLight] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [brightness, setBrightness] = useState(100);
  const searchRef = useRef<HTMLInputElement | null>(null);


  useEffect(() => {
    const updateClock = () => setNow(new Date());
    const initialTimer = window.setTimeout(updateClock, 0);
    const timer = window.setInterval(updateClock, 1000);
    return () => { window.clearTimeout(initialTimer); window.clearInterval(timer); };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 5200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const closeOverlays = () => { setMenuOpen(false); setPanel(null); setContextMenu(null); };

  const openApp = useCallback((id: WindowId) => {
    openWindow(id);
    setRecent((current) => [id, ...current.filter((item) => item !== id)].slice(0, 5));
    setMenuOpen(false);
    setPanel(null);
    setContextMenu(null);
  }, [openWindow]);

  const toggleMenu = useCallback(() => {
    setMenuOpen((value) => !value);
    setPanel(null);
    setContextMenu(null);
    window.setTimeout(() => searchRef.current?.focus(), 60);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (locked) return;
        if (menuOpen || panel || contextMenu) { closeOverlays(); return; }
        const target = event.target as HTMLElement | null;
        const field = target?.closest("input, textarea, select");
        const win = target?.closest<HTMLElement>(".desktop-window");
        // First Esc leaves a text field; the next one closes the window.
        if (field && win) { win.focus({ preventScroll: true }); return; }
        closeFocused();
      }
      if ((event.key === "F1" || event.key === "F2") && event.altKey) { event.preventDefault(); toggleMenu(); }
      if (event.ctrlKey && event.altKey && event.key.toLowerCase() === "t") { event.preventDefault(); openApp("terminal"); }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [openApp, toggleMenu, closeFocused, menuOpen, panel, contextMenu, locked]);

  const visibleProjects = useMemo(() => {
    const query = projectQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => !query || projectSearchText(project).includes(query));
  }, [projectQuery]);

  const visibleStack = useMemo(() => {
    const query = stackQuery.trim().toLowerCase();
    return STACK_SECTIONS
      .map((section) => ({ ...section, items: section.items.filter((item) => !query || stackSearchText(item).includes(query)) }))
      .filter((section) => section.items.length);
  }, [stackQuery]);

  const launchResult = (result: AppSearchResult) => {
    if (result.href) {
      if (result.href.startsWith("mailto:")) window.location.href = result.href;
      else window.open(result.href, "_blank", "noopener,noreferrer");
      setMenuOpen(false);
      setMenuQuery("");
      return;
    }
    if (result.kind === "project") setProjectQuery(result.label);
    if (result.kind === "tech") setStackQuery(result.label);
    if (result.kind === "app" && result.id === "projects") setProjectQuery("");
    if (result.kind === "app" && result.id === "stack") setStackQuery("");
    openApp(result.id);
    setMenuQuery("");
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("subject") || "Portfolio inquiry");
    const body = `${String(data.get("message") || "")}\n\nFrom: ${String(data.get("name") || "")}\nEmail: ${String(data.get("email") || "")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormStatus("Opening your mail client…");
  };

  const cycleWallpaper = () => {
    const index = WALLPAPERS.findIndex((item) => item.id === wallpaper);
    const next = WALLPAPERS[(index + 1) % WALLPAPERS.length];
    setWallpaper(next.id);
    setToast(`Wallpaper: ${next.label}`);
  };

  const lock = () => { closeOverlays(); setLocked(true); };

  const renderApp = (id: WindowId) => {
    switch (id) {
      case "about":
        return <AboutApp openWindow={openApp} formStatus={formStatus} onContactSubmit={handleContactSubmit} />;
      case "projects":
        return <ProjectsApp query={projectQuery} setQuery={setProjectQuery} items={visibleProjects} />;
      case "stack":
        return <StackApp query={stackQuery} setQuery={setStackQuery} sections={visibleStack} />;
      case "contact":
        return <ContactApp status={formStatus} onSubmit={handleContactSubmit} />;
      case "terminal":
        return <TerminalApp openWindow={openApp} onExit={() => updateWindow("terminal", { isOpen: false })} />;
      case "experience":
        return <ExperienceApp />;
    }
  };

  const timeLabel = now ? new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit", hour12: false }).format(now) : "--:--";
  const dateLabel = now ? new Intl.DateTimeFormat("en", { weekday: "short", day: "numeric", month: "short" }).format(now) : "";
  const anyMaximized = windows.some((item) => item.isOpen && !item.isMinimized && item.isMaximized);

  return (
    <main className={`linux-shell ${darkMode ? "theme-dark" : "theme-light"} ${nightLight ? "night-light" : ""} wp-${wallpaper}`}>
      <h1 className="sr-only">Jon Vic Barcenas, junior full-stack developer: portfolio</h1>
      <a
        className="skip-link"
        href={focusedId ? `#window-${focusedId}` : "#desktop-workspace"}
        onClick={(event) => {
          const target = document.getElementById(focusedId ? `window-${focusedId}` : "desktop-workspace");
          if (!target) return;
          event.preventDefault();
          target.focus();
        }}
      >
        {focusedId ? `Skip to ${APP_META.find((app) => app.id === focusedId)?.title ?? "window"} window` : "Skip to desktop"}
      </a>
      <TopPanel
        windows={windows}
        focusedId={focusedId}
        timeLabel={timeLabel}
        dateLabel={dateLabel}
        menuOpen={menuOpen}
        activePanel={panel}
        onToggleMenu={toggleMenu}
        onToggleApp={(id) => { toggleDockApp(id); closeOverlays(); }}
        onOpenApp={openApp}
        onToggleCalendar={() => { setPanel(panel === "calendar" ? null : "calendar"); setMenuOpen(false); }}
        onToggleQuickSettings={() => { setPanel(panel === "quick" ? null : "quick"); setMenuOpen(false); }}
      />

      <section
        id="desktop-workspace"
        tabIndex={-1}
        className="desktop-workspace"
        aria-label="Desktop"
        onContextMenu={(event) => { event.preventDefault(); setContextMenu({ x: event.clientX, y: event.clientY }); setPanel(null); setMenuOpen(false); }}
        onPointerDown={(event) => { if (event.target === event.currentTarget || (event.target as HTMLElement).closest(".wallpaper")) closeOverlays(); }}
      >
        <div className="wallpaper" aria-hidden="true">
          <svg className="wp-streaks" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="streak-a" x1="0" x2="1"><stop offset="0" stopColor="var(--wp-a)" stopOpacity="0" /><stop offset=".55" stopColor="var(--wp-a)" stopOpacity=".85" /><stop offset="1" stopColor="var(--wp-b)" stopOpacity="0" /></linearGradient>
              <linearGradient id="streak-b" x1="0" x2="1"><stop offset="0" stopColor="var(--wp-b)" stopOpacity="0" /><stop offset=".45" stopColor="var(--wp-b)" stopOpacity=".6" /><stop offset="1" stopColor="var(--wp-a)" stopOpacity="0" /></linearGradient>
            </defs>
            <path d="M-60 760 C 380 620 620 830 980 640 S 1460 420 1680 470" stroke="url(#streak-a)" strokeWidth="1.6" fill="none" />
            <path d="M-80 820 C 420 700 700 900 1080 720 S 1500 560 1700 600" stroke="url(#streak-b)" strokeWidth="1.2" fill="none" />
          </svg>
          <div className="wp-emblem">
            <p className="wp-wordmark">Jon Vic Barcenas</p>
            <p className="wp-tagline">Junior full-stack developer · Cebu, PH</p>
          </div>
        </div>

        <div className="desktop-shortcuts" aria-label="Desktop icons">
          {DESKTOP_ICONS.map((icon) => {
            const app = APP_META.find((item) => item.id === icon.id)!;
            const Icon = app.icon;
            return (
              <button key={icon.id} className="desktop-shortcut" type="button" onClick={() => openApp(icon.id)} title={app.description}>
                <span className={`desk-icon ${app.className}`}><Icon aria-hidden="true" /></span>
                <span>{icon.label}</span>
              </button>
            );
          })}
          <a className="desktop-shortcut" href={RESUME_URL} target="_blank" rel="noreferrer" title="Open my resume (Google Drive)">
            <span className="desk-icon app-pdf"><Download aria-hidden="true" /><b>PDF</b></span>
            <span>resume.pdf</span>
          </a>
        </div>

        <SystemMonitor hidden={anyMaximized} />

        {windows.map((item) => !item.isOpen || item.isMinimized ? null : (
          <DesktopWindow key={item.id} item={item} focused={focusedId === item.id} focusSignal={focusRequest?.id === item.id ? focusRequest.seq : undefined} updateWindow={updateWindow} raiseWindow={raiseWindow} startDrag={startDrag} moveDrag={moveDrag} stopDrag={stopDrag}>
            {renderApp(item.id)}
          </DesktopWindow>
        ))}

        {!windows.some((item) => item.isOpen && !item.isMinimized) ? (
          <p className="workspace-hint">Pick an icon to open it, or press <kbd>Alt</kbd>+<kbd>F1</kbd> for the menu.</p>
        ) : null}

        {contextMenu ? <DesktopContextMenu x={contextMenu.x} y={contextMenu.y} openApp={openApp} close={() => setContextMenu(null)} cycleWallpaper={cycleWallpaper} showQuickSettings={() => setPanel("quick")} /> : null}
      </section>

      {menuOpen ? <AppMenu query={menuQuery} setQuery={setMenuQuery} searchRef={searchRef} recent={recent} onLaunch={launchResult} onLock={lock} onSettings={() => { setMenuOpen(false); setPanel("quick"); }} onClose={() => setMenuOpen(false)} /> : null}
      {panel === "calendar" && now ? <CalendarPanel now={now} onClose={() => setPanel(null)} /> : null}
      {panel === "quick" ? <QuickSettingsPanel nightLight={nightLight} setNightLight={setNightLight} darkMode={darkMode} setDarkMode={setDarkMode} brightness={brightness} setBrightness={setBrightness} wallpaper={wallpaper} setWallpaper={setWallpaper} onLock={lock} /> : null}

      {toast ? (
        <div className="system-toast" role="status">
          <span className="toast-icon"><Bell /></span>
          <div><strong>System</strong><p>{toast}</p></div>
          <button type="button" onClick={() => setToast("")} aria-label="Dismiss notification"><X /></button>
        </div>
      ) : null}

      <div className="dim-layer" style={{ opacity: (100 - brightness) / 100 * 0.75 }} aria-hidden="true" />
      {locked ? <LockScreen now={now} onUnlock={() => setLocked(false)} /> : null}
    </main>
  );
}
