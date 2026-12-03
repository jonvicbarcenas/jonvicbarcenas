import { ChevronRight, FolderCode, Image as ImageIcon, LayoutGrid, Settings, SquareTerminal } from "lucide-react";
import { APP_META } from "../desktop.data";
import type { WindowId } from "../desktop.types";

type DesktopContextMenuProps = {
  x: number;
  y: number;
  openApp: (id: WindowId) => void;
  close: () => void;
  cycleWallpaper: () => void;
  showQuickSettings: () => void;
};

export function DesktopContextMenu({ x, y, openApp, close, cycleWallpaper, showQuickSettings }: DesktopContextMenuProps) {
  const left = Math.min(x, window.innerWidth - 272);
  const flipSub = left > window.innerWidth - 490;
  return (
    <div className={`desktop-context-menu ${flipSub ? "flip-sub" : ""}`} role="menu" style={{ left, top: Math.min(y - 30, window.innerHeight - 300) }}>
      <button role="menuitem" type="button" onClick={() => openApp("terminal")}><SquareTerminal />Open Terminal<kbd>Ctrl+Alt+T</kbd></button>
      <button role="menuitem" type="button" onClick={() => openApp("projects")}><FolderCode />Open in File Manager</button>
      <span className="menu-sep" />
      <div className="menu-submenu" role="none">
        <button role="menuitem" type="button" aria-haspopup="menu"><LayoutGrid />Applications<ChevronRight className="menu-chevron" /></button>
        <div className="submenu-panel" role="menu">
          {APP_META.map((app) => {
            const Icon = app.icon;
            return <button key={app.id} role="menuitem" type="button" onClick={() => openApp(app.id)}><Icon />{app.title}</button>;
          })}
        </div>
      </div>
      <span className="menu-sep" />
      <button role="menuitem" type="button" onClick={() => { close(); cycleWallpaper(); }}><ImageIcon />Change Wallpaper</button>
      <button role="menuitem" type="button" onClick={() => { close(); showQuickSettings(); }}><Settings />Desktop Settings…</button>
    </div>
  );
}
