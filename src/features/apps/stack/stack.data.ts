import {
  Bot,
  Cloud,
  FlaskConical,
  Network,
  Braces,
  Code2,
  Coffee,
  Component,
  Database,
  Globe2,
  Palette,
  Rocket,
  Server,
  ServerCog,
  Smartphone,
  Terminal,
} from "lucide-react";
import type { StackItem, StackSection } from "./stack.types";

export const STACK_SECTIONS: StackSection[] = [
  {
    title: "Languages",
    icon: Code2,
    items: [
      { name: "TypeScript", level: "Primary", tone: "expert", description: "Typed React interfaces, Vite apps, Node services, validation, and reusable UI systems.", icon: Braces, search: "javascript react vite node frontend" },
      { name: "Java", level: "Proficient", tone: "proficient", description: "Spring Boot services, authentication systems, and object-oriented game development.", icon: Coffee, search: "spring boot oop libgdx backend" },
      { name: "Kotlin", level: "Proficient", tone: "proficient", description: "Android activities, fragments, adapters, notifications, security, and mobile state.", icon: Smartphone, search: "android retrofit gradle mobile" },
      { name: "Python", level: "Scripting", tone: "advanced", description: "Cloud sync scripts on a Raspberry Pi, Django basics and automation.", icon: Terminal, search: "django scripting automation raspberry pi" },
      { name: "C#", level: "Familiar", tone: "advanced", description: "Coursework and small exercises.", icon: Code2, search: "csharp dotnet" },
    ],
  },
  {
    title: "Interfaces",
    icon: Component,
    items: [
      { name: "React + Vite", level: "Core", tone: "expert", description: "Dashboards, form systems, validation flows, reports, and deployable applications.", icon: Component, search: "react vite tailwind mui bootstrap" },
      { name: "HTML/CSS/JS", level: "Daily", tone: "proficient", description: "Responsive interfaces, semantic markup, accessibility, and practical browser behavior.", icon: Globe2, search: "responsive web accessibility" },
      { name: "UI Systems", level: "Tooling", tone: "advanced", description: "Tailwind CSS, Bootstrap, MUI, Figma, tokens, and structured design iteration.", icon: Palette, search: "figma design system tailwind" },
    ],
  },
  {
    title: "Cloud & networking",
    icon: Cloud,
    items: [
      { name: "AWS & DigitalOcean", level: "Hosting", tone: "proficient", description: "Hosting projects on Ubuntu virtual machines. AWS Academy Cloud Foundations graduate.", icon: Cloud, search: "aws digitalocean cloud hosting ubuntu vm ec2" },
      { name: "Linux & Docker", level: "Ops", tone: "proficient", description: "Ubuntu servers and Docker containers for running and shipping services.", icon: Server, search: "linux ubuntu docker devops containers" },
      { name: "MikroTik & Raspberry Pi", level: "Networking", tone: "advanced", description: "RouterOS scripting and a Pi-backed captive portal for a client.", icon: Network, search: "mikrotik routeros raspberry pi networking captive portal" },
    ],
  },
  {
    title: "Systems & workflow",
    icon: ServerCog,
    items: [
      { name: "APIs", level: "Backend", tone: "proficient", description: "Spring Boot, Django, REST, WebSocket/STOMP, Node concepts, and validation.", icon: Server, search: "api websocket rest django spring" },
      { name: "Databases", level: "Data", tone: "proficient", description: "SQLite, PostgreSQL and MongoDB, plus MySQL in coursework.", icon: Database, search: "sql nosql database modeling sqlite postgresql mongodb mysql" },
      { name: "Testing & QA", level: "Quality", tone: "proficient", description: "Vitest and Playwright for automated tests, Jira for tracking issues.", icon: FlaskConical, search: "qa testing vitest playwright jira quality assurance" },
      { name: "Delivery", level: "Workflow", tone: "expert", description: "Git and GitHub, Vercel deploys, VS Code, Android Studio and Figma.", icon: Rocket, search: "git github vercel deployment vscode android studio figma" },
      { name: "AI-assisted work", level: "AI tools", tone: "advanced", description: "ChatGPT, Codex, and Gemini APIs for planning, debugging, review, and learning.", icon: Bot, search: "llm gemini chatgpt codex planning" },
    ],
  },
];

export function stackSearchText(item: StackItem) {
  return `${item.name} ${item.level} ${item.description} ${item.search}`.toLowerCase();
}
