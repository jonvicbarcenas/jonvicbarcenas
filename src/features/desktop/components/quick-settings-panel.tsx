import { Image as ImageIcon, Lock, Monitor, Moon, Palette, Sun } from "lucide-react";
import { WALLPAPERS } from "../desktop.data";
import type { Wallpaper } from "../desktop.types";

type QuickSettingsPanelProps = {
  nightLight: boolean; setNightLight: (value: boolean) => void;
  darkMode: boolean; setDarkMode: (value: boolean) => void;
  brightness: number; setBrightness: (value: number) => void;
  wallpaper: Wallpaper; setWallpaper: (value: Wallpaper) => void;
  onLock: () => void;
};

export function QuickSettingsPanel(props: QuickSettingsPanelProps) {
  const toggles = [
    { label: "Dark style", detail: props.darkMode ? "On" : "Off", on: props.darkMode, icon: props.darkMode ? Palette : Sun, toggle: () => props.setDarkMode(!props.darkMode) },
    { label: "Night Light", detail: props.nightLight ? "Warm" : "Off", on: props.nightLight, icon: Moon, toggle: () => props.setNightLight(!props.nightLight) },
  ];

  return (
    <aside className="panel-popover quick-popover" aria-label="Display settings">
      <div className="quick-grid">
        {toggles.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.label} className={item.on ? "is-on" : ""} type="button" onClick={item.toggle} aria-pressed={item.on}>
              <Icon aria-hidden="true" /><span><strong>{item.label}</strong><small>{item.detail}</small></span>
            </button>
          );
        })}
      </div>
      <div className="quick-sliders">
        <label><Monitor aria-hidden="true" /><input type="range" min="30" max="100" value={props.brightness} onChange={(event) => props.setBrightness(Number(event.target.value))} aria-label="Brightness" style={{ "--fill": `${((props.brightness - 30) / 70) * 100}%` } as React.CSSProperties} /><span>{props.brightness}%</span></label>
      </div>
      <div className="quick-wallpapers" role="radiogroup" aria-label="Wallpaper">
        <span><ImageIcon aria-hidden="true" />Wallpaper</span>
        <div>
          {WALLPAPERS.map((item) => (
            <button key={item.id} type="button" role="radio" aria-checked={props.wallpaper === item.id} className={`wp-swatch wp-${item.id} ${props.wallpaper === item.id ? "is-on" : ""}`} onClick={() => props.setWallpaper(item.id)} title={item.label} aria-label={item.label} />
          ))}
        </div>
      </div>
      <div className="power-row">
        <button type="button" onClick={props.onLock}><Lock aria-hidden="true" />Lock screen</button>
      </div>
    </aside>
  );
}
