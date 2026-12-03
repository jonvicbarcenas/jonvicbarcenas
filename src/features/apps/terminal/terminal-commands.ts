import type { WindowId } from "@/features/desktop/desktop.types";
import { PROJECTS } from "@/features/apps/projects/projects.data";
import { STACK_SECTIONS } from "@/features/apps/stack/stack.data";
import { CERTIFICATIONS, EXPERIENCE } from "@/features/apps/experience/experience.data";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "@/lib/links";

export type Tone = "default" | "muted" | "ok" | "err" | "warn" | "accent" | "info" | "bold";
export type Segment = { text: string; tone?: Tone; href?: string };
export type OutLine = Segment[];

export type TerminalResult = {
  lines?: OutLine[];
  openWindow?: WindowId;
  openUrl?: string;
  clear?: boolean;
  exit?: boolean;
  neofetch?: boolean;
};

const t = (text: string, tone: Tone = "default", href?: string): Segment => ({ text, tone, href });
const line = (...segments: (Segment | string)[]): OutLine => segments.map((s) => (typeof s === "string" ? t(s) : s));

const APP_ALIASES: Record<string, WindowId> = {
  about: "about", home: "about", projects: "projects", skills: "stack", stack: "stack", tools: "stack",
  contact: "contact", experience: "experience", journey: "experience", terminal: "terminal",
};

const FILES: Record<string, () => OutLine[]> = {
  "about.md": () => [
    line(t("# Jon Vic Barcenas", "accent")),
    line("BSIT student @ Cebu Institute of Technology – University."),
    line("Building web apps, backend services and small networked systems."),
    line("Hosts projects on AWS and DigitalOcean. Graduating June 2027."),
    line("Looking for internships: software engineering, QA, cloud, DevOps."),
  ],
  "contact.txt": () => [
    line(t("email    ", "muted"), t(EMAIL, "info", `mailto:${EMAIL}`)),
    line(t("github   ", "muted"), t(GITHUB_URL, "info", GITHUB_URL)),
    line(t("linkedin ", "muted"), t(LINKEDIN_URL, "info", LINKEDIN_URL)),
    line(t("resume   ", "muted"), t("resume.pdf (Google Drive)", "info", RESUME_URL)),
  ],
  "skills.txt": () => STACK_SECTIONS.flatMap((section) => [
    line(t(`[${section.title}]`, "accent")),
    ...section.items.map((item) => line(t("  ▸ ", "ok"), t(item.name.padEnd(18), "bold"), t(item.level, "muted"))),
  ]),
  "certifications.txt": () => CERTIFICATIONS.map((c) => line(t(c.date.padEnd(10), "muted"), c.href ? t(c.name, "info", c.href) : t(c.name, "bold"), t(` — ${c.issuer}`, "muted"))),
  "experience.log": () => EXPERIENCE.map((item) => line(t(`[${item.year}] `, "warn"), t(item.title, "bold"), t(` — ${item.subtitle}`, "muted"))),
  "resume.pdf": () => [line(t("PDF document. Run ", "muted"), t("resume", "accent"), t(" to open it.", "muted"))],
};

const DIRS: Record<string, string[]> = {
  "~": ["about.md", "certifications.txt", "contact.txt", "experience.log", "projects/", "resume.pdf", "skills.txt"],
  "~/projects": PROJECTS.map((p) => `${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}/`),
};

export const COMMANDS = [
  "help", "ls", "cd", "pwd", "cat", "whoami", "neofetch", "open", "projects", "skills",
  "contact", "experience", "certs", "resume", "date", "echo", "history", "clear", "exit",
];

const HELP: [string, string][] = [
  ["whoami", "a one-line introduction"],
  ["projects", "list projects"],
  ["skills", "languages and tools"],
  ["experience", "timeline"],
  ["certs", "certifications"],
  ["contact", "email and links"],
  ["resume", "open my resume"],
  ["open <app>", "open a window: about, projects, skills, contact"],
  ["ls / cd / cat <file>", "browse the files in ~"],
  ["neofetch", "summary card"],
  ["clear / exit", "clear the screen or close the terminal"],
];

export function runTerminalCommand(value: string, ctx: { cwd: string; history: string[] }): TerminalResult & { cwd?: string } {
  const input = value.trim();
  if (!input) return {};
  const [command, ...args] = input.split(/\s+/);
  const name = command.toLowerCase();
  const arg = args.join(" ");

  switch (name) {
    case "clear":
      return { clear: true };
    case "exit":
    case "logout":
      return { exit: true, lines: [line(t("logout", "muted"))] };
    case "help":
      return {
        lines: [
          line(t("Available commands", "accent")),
          line(""),
          ...HELP.map(([cmd, desc]) => line(t(`  ${cmd.padEnd(26)}`, "ok"), t(desc, "muted"))),
          line(""),
          line(t("↑/↓ for history · Tab to autocomplete", "muted")),
        ],
      };
    case "whoami":
      return { lines: [line(t("Jon Vic Barcenas", "bold"), t(" — BSIT student and junior full-stack developer in Cebu, Philippines.", "muted"))] };
    case "pwd":
      return { lines: [line(ctx.cwd.replace("~", "/home/jonvic"))] };
    case "date":
      return { lines: [line(new Date().toString())] };
    case "echo":
      return { lines: [line(arg.replace(/^["']|["']$/g, ""))] };
    case "history":
      return { lines: ctx.history.map((cmd, i) => line(t(String(i + 1).padStart(4) + "  ", "muted"), cmd)) };
    case "cd": {
      const target = !arg || arg === "~" ? "~" : arg === ".." ? "~" : arg.replace(/\/$/, "").replace(/^~\//, "");
      const resolved = target === "~" ? "~" : ctx.cwd === "~" ? `~/${target}` : `${ctx.cwd}/${target}`;
      if (DIRS[resolved]) return { cwd: resolved };
      return { lines: [line(t(`cd: no such file or directory: ${arg}`, "err"))] };
    }
    case "ls":
    case "ll":
    case "dir": {
      const target = args.find((a) => !a.startsWith("-"));
      const dir = target ? (target.startsWith("~") ? target.replace(/\/$/, "") : `${ctx.cwd === "~" ? "~" : ctx.cwd}/${target.replace(/\/$/, "")}`) : ctx.cwd;
      const entries = DIRS[dir];
      if (!entries) return { lines: [line(t(`ls: cannot access '${target}': No such file or directory`, "err"))] };
      const long = name === "ll" || args.some((a) => a.startsWith("-") && a.includes("l"));
      if (long) {
        return {
          lines: [
            line(t(`total ${entries.length * 4}`, "muted")),
            ...entries.map((entry) => {
              const isDir = entry.endsWith("/");
              return line(t(isDir ? "drwxr-xr-x" : "-rw-r--r--", "muted"), "  1 jonvic jonvic ", t((isDir ? "4096" : "1337").padStart(5), "muted"), " ", t(entry, isDir ? "info" : entry.endsWith(".pdf") ? "warn" : "default"));
            }),
          ],
        };
      }
      return { lines: [entries.map((entry) => t(entry + "   ", entry.endsWith("/") ? "info" : entry.endsWith(".pdf") ? "warn" : "default"))] };
    }
    case "cat":
    case "less":
    case "more": {
      if (!arg) return { lines: [line(t("cat: missing file operand", "err"))] };
      const file = FILES[arg.replace(/^~\//, "")];
      return file ? { lines: file() } : { lines: [line(t(`cat: ${arg}: No such file or directory`, "err"))] };
    }
    case "neofetch":
    case "fastfetch":
      return { neofetch: true };
    case "projects":
      return {
        lines: PROJECTS.map((p) => line(t("● ", p.statusTone === "production" ? "ok" : p.statusTone === "archive" ? "muted" : "warn"), t(p.title.padEnd(22), "bold"), t(p.meta, "muted"))),
        openWindow: args.includes("--open") ? "projects" : undefined,
      };
    case "skills":
    case "stack":
      return { lines: FILES["skills.txt"]() };
    case "certs":
    case "certifications":
      return { lines: FILES["certifications.txt"]() };
    case "experience":
      return { lines: FILES["experience.log"]() };
    case "contact":
      return { lines: FILES["contact.txt"]() };
    case "resume":
    case "cv":
      return { lines: [line("Opening resume in a new tab…")], openUrl: RESUME_URL };
    case "open": {
      const key = (args[0] || "").toLowerCase();
      if (key === "resume" || key === "cv" || key === "resume.pdf") return { lines: [line("Opening resume in a new tab…")], openUrl: RESUME_URL };
      if (key === "github") return { lines: [line("Opening GitHub…")], openUrl: GITHUB_URL };
      if (key === "linkedin") return { lines: [line("Opening LinkedIn…")], openUrl: LINKEDIN_URL };
      const target = APP_ALIASES[key];
      return target
        ? { lines: [line(`Opening ${target}…`)], openWindow: target }
        : { lines: [line(t("usage: ", "muted"), "open <about|projects|skills|experience|contact|resume|github|linkedin>")] };
    }
    default:
      if (APP_ALIASES[name]) return { lines: [line(`Opening ${APP_ALIASES[name]}…`)], openWindow: APP_ALIASES[name] };
      return { lines: [line(t(`command not found: ${command}`, "err")), line(t("Type ", "muted"), t("help", "accent"), t(" to see available commands.", "muted"))] };
  }
}

export function completeCommand(value: string, cwd: string): string {
  const parts = value.split(/\s+/);
  if (parts.length === 1) {
    const matches = COMMANDS.filter((cmd) => cmd.startsWith(parts[0].toLowerCase()));
    return matches.length === 1 ? `${matches[0]} ` : value;
  }
  const last = parts[parts.length - 1];
  const pool = parts[0] === "open" ? [...Object.keys(APP_ALIASES), "resume", "github", "linkedin"] : DIRS[cwd] ?? [];
  const matches = pool.filter((entry) => entry.startsWith(last));
  if (matches.length !== 1) return value;
  return [...parts.slice(0, -1), matches[0]].join(" ");
}
