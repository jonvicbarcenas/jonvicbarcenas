import { FolderCode, Globe, SlidersHorizontal, SquareTerminal } from "lucide-react";
import Image from "next/image";
import { GITHUB_URL } from "@/lib/links";
import type { DesktopWindow, WindowId } from "../desktop.types";

type TopPanelProps = {
  windows: DesktopWindow[];
  focusedId?: WindowId;
  timeLabel: string;
  dateLabel: string;
  menuOpen: boolean;
  activePanel: "calendar" | "quick" | null;
  onToggleMenu: () => void;
  onToggleApp: (id: WindowId) => void;
  onOpenApp: (id: WindowId) => void;
  onToggleCalendar: () => void;
  onToggleQuickSettings: () => void;
};

export function TopPanel(props: TopPanelProps) {
  const openWindows = props.windows.filter((item) => item.isOpen);

  return (
    <header className="shell-panel" aria-label="System panel">
      <div className="panel-start">
        <button className={`panel-menu-button ${props.menuOpen ? "is-active" : ""}`} type="button" onClick={props.onToggleMenu} aria-expanded={props.menuOpen} aria-label="Applications menu" title="Applications (Alt+F1)">
          <Image src="/image.jpg" alt="" width={20} height={20} />
        </button>
        <span className="panel-sep" />
        <div className="panel-launchers" aria-label="Launchers">
          <button type="button" onClick={() => props.onOpenApp("projects")} title="Projects" aria-label="Open projects"><FolderCode aria-hidden="true" /></button>
          <button type="button" onClick={() => props.onOpenApp("terminal")} title="Terminal (Ctrl+Alt+T)" aria-label="Open terminal"><SquareTerminal aria-hidden="true" /></button>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" title="GitHub" aria-label="Open GitHub profile"><Globe aria-hidden="true" /></a>
        </div>
        <span className="panel-sep" />
      </div>

      <nav className="panel-tasklist" aria-label="Open windows">
        {openWindows.map((item) => {
          const Icon = item.icon;
          const active = props.focusedId === item.id;
          return (
            <button key={item.id} type="button" className={`${active ? "is-active" : ""} ${item.isMinimized ? "is-minimized" : ""}`} onClick={() => props.onToggleApp(item.id)} title={`${item.title} — ${item.subtitle}`} aria-pressed={active}>
              <Icon aria-hidden="true" />
              <span>{item.title}</span>
            </button>
          );
        })}
      </nav>

      <div className="panel-end">
        <button className="panel-icon" type="button" onClick={props.onToggleQuickSettings} aria-expanded={props.activePanel === "quick"} aria-label="Display settings" title="Display settings"><SlidersHorizontal aria-hidden="true" /></button>
        <span className="panel-sep" />
        <button className="panel-clock" type="button" onClick={props.onToggleCalendar} aria-expanded={props.activePanel === "calendar"} aria-label={`Calendar, ${props.dateLabel} ${props.timeLabel}`}>
          <span className="clock-date">{props.dateLabel}</span>
          <strong>{props.timeLabel}</strong>
        </button>
      </div>
    </header>
  );
}
