import {
  BriefcaseBusiness,
  CircleUserRound,
  FolderCode,
  Grid3X3,
  MessageSquareText,
  SquareTerminal,
} from "lucide-react";
import { PROJECTS } from "@/features/apps/projects/projects.data";
import type { AppMeta, DesktopWindow, Wallpaper } from "./desktop.types";

export const PANEL_HEIGHT = 30;

export const WINDOW_SEED: DesktopWindow[] = [
  { id: "about", title: "About", subtitle: "Jon Vic Barcenas", icon: CircleUserRound, className: "app-about", isOpen: true, isMinimized: false, isMaximized: false, x: 150, y: 46, width: 940, height: 640, zIndex: 12 },
  { id: "projects", title: "Projects", subtitle: `${PROJECTS.length} projects`, icon: FolderCode, className: "app-files", isOpen: false, isMinimized: false, isMaximized: false, x: 196, y: 64, width: 980, height: 660, zIndex: 8 },
  { id: "stack", title: "Tool Stack", subtitle: "Languages & tools", icon: Grid3X3, className: "app-stack", isOpen: false, isMinimized: false, isMaximized: false, x: 232, y: 82, width: 940, height: 640, zIndex: 7 },
  { id: "contact", title: "Contact", subtitle: "Get in touch", icon: MessageSquareText, className: "app-contact", isOpen: false, isMinimized: false, isMaximized: false, x: 268, y: 100, width: 900, height: 620, zIndex: 6 },
  { id: "terminal", title: "Terminal", subtitle: "jonvic@portfolio: ~", icon: SquareTerminal, className: "app-terminal", isOpen: false, isMinimized: false, isMaximized: false, x: 320, y: 128, width: 820, height: 520, zIndex: 5 },
  { id: "experience", title: "Experience", subtitle: "Timeline", icon: BriefcaseBusiness, className: "app-experience", isOpen: false, isMinimized: false, isMaximized: false, x: 290, y: 76, width: 820, height: 610, zIndex: 4 },
];

const APP_INFO: Record<string, { description: string; category: string }> = {
  about: { description: "Background, focus and what I build", category: "About" },
  projects: { description: "Shipped apps, systems and experiments", category: "Projects" },
  stack: { description: "Languages, frameworks and tooling", category: "Tool Stack" },
  experience: { description: "Timeline of study and product work", category: "Experience" },
  contact: { description: "Email, socials and a message form", category: "Contact" },
  terminal: { description: "Browse the portfolio with commands", category: "Utilities" },
};

export const APP_META: AppMeta[] = WINDOW_SEED.map(({ id, title, subtitle, icon, className }) => ({
  id,
  title,
  subtitle,
  icon,
  className,
  ...APP_INFO[id],
}));

export const WALLPAPERS: { id: Wallpaper; label: string }[] = [
  { id: "abyss", label: "Midnight" },
  { id: "grid", label: "Dusk" },
  { id: "ember", label: "Slate" },
];
