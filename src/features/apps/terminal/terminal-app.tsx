"use client";

import { Plus, SquareTerminal, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { PROJECTS } from "@/features/apps/projects/projects.data";
import type { WindowId } from "@/features/desktop/desktop.types";
import { completeCommand, runTerminalCommand, type OutLine } from "./terminal-commands";

type Entry =
  | { kind: "prompt"; cwd: string; command: string }
  | { kind: "out"; line: OutLine }
  | { kind: "neofetch" };

const MOTD: Entry[] = [
  { kind: "out", line: [{ text: "Hi, I'm Jon Vic. This terminal is another way to browse my portfolio." }] },
  { kind: "out", line: [{ text: "Type " , tone: "muted" }, { text: "help", tone: "accent" }, { text: " to see the commands, or click one of the suggestions above.", tone: "muted" }] },
  { kind: "out", line: [{ text: "" }] },
];

function Prompt({ cwd }: { cwd: string }) {
  return (
    <span className="term-prompt" aria-hidden="true">
      <span className="p-frame">┌──(</span><span className="p-user">jonvic@portfolio</span><span className="p-frame">)-[</span><span className="p-cwd">{cwd}</span><span className="p-frame">]</span>
    </span>
  );
}

function Neofetch() {
  const resolution = typeof window === "undefined" ? "1920x1080" : `${window.innerWidth}x${window.innerHeight}`;
  const info: [string, string][] = [
    ["Name", "Jon Vic Barcenas"],
    ["Role", "Junior full-stack developer"],
    ["Location", "Cebu, Philippines"],
    ["Education", "BSIT, CIT-U (expected June 2027)"],
    ["Languages", "TypeScript, Python, Java, Kotlin, C#"],
    ["Frontend", "React, Vite, Tailwind"],
    ["Backend", "Node.js, Spring Boot, Django"],
    ["Cloud", "AWS, DigitalOcean, Docker"],
    ["Projects", `${PROJECTS.length} on GitHub`],
    ["Display", resolution],
  ];
  return (
    <div className="neofetch">
      <Image className="neofetch-logo" src="/image.jpg" alt="" width={96} height={96} />
      <div>
        <p><span className="p-user">jonvic</span>@<span className="p-user">portfolio</span></p>
        <p className="nf-rule">-----------------</p>
        {info.map(([key, value]) => <p key={key}><b>{key}</b>: {value}</p>)}
        <p className="nf-colors">{["#000", "#e8414c", "#29d398", "#f5c542", "#367bf0", "#c26bf0", "#19c7d4", "#d8dee9"].map((color) => <i key={color} style={{ background: color }} />)}</p>
      </div>
    </div>
  );
}

export function TerminalApp({ openWindow, onExit }: { openWindow: (id: WindowId) => void; onExit: () => void }) {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<Entry[]>(MOTD);
  const [cwd, setCwd] = useState("~");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const screen = screenRef.current;
    if (screen) screen.scrollTop = screen.scrollHeight;
  }, [entries]);

  useEffect(() => { inputRef.current?.focus({ preventScroll: true }); }, []);

  const execute = () => {
    const command = input.trim();
    const promptEntry: Entry = { kind: "prompt", cwd, command: input };
    setInput("");
    setCursor(-1);
    if (!command) { setEntries((current) => [...current, promptEntry]); return; }
    const nextHistory = [...history, command];
    setHistory(nextHistory);
    const result = runTerminalCommand(command, { cwd, history: nextHistory });
    if (result.clear) { setEntries([]); return; }
    if (result.cwd) setCwd(result.cwd);
    const output: Entry[] = result.neofetch ? [{ kind: "neofetch" }] : (result.lines ?? []).map((line) => ({ kind: "out", line }));
    setEntries((current) => [...current, promptEntry, ...output]);
    if (result.openWindow) window.setTimeout(() => openWindow(result.openWindow!), 250);
    if (result.openUrl) window.open(result.openUrl, "_blank", "noopener,noreferrer");
    if (result.exit) window.setTimeout(onExit, 300);
  };

  const handleKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!history.length) return;
      const next = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setInput(history[next]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (cursor === -1) return;
      const next = cursor + 1;
      if (next >= history.length) { setCursor(-1); setInput(""); } else { setCursor(next); setInput(history[next]); }
    } else if (event.key === "Tab") {
      event.preventDefault();
      setInput((value) => completeCommand(value, cwd));
    } else if (event.key.toLowerCase() === "l" && event.ctrlKey) {
      event.preventDefault();
      setEntries([]);
    } else if (event.key.toLowerCase() === "c" && event.ctrlKey && !window.getSelection()?.toString()) {
      event.preventDefault();
      setEntries((current) => [...current, { kind: "prompt", cwd, command: `${input}^C` }]);
      setInput("");
    }
  };

  const runChip = (cmd: string) => { setInput(cmd); window.setTimeout(() => inputRef.current?.form?.requestSubmit(), 0); };

  return (
    <div className="terminal-app" onClick={() => { if (!window.getSelection()?.toString()) inputRef.current?.focus(); }}>
      <div className="terminal-menubar" aria-hidden="true"><span>File</span><span>Actions</span><span>Edit</span><span>View</span><span>Help</span></div>
      <div className="terminal-tabs">
        <button className="is-active" type="button"><SquareTerminal />jonvic@portfolio: {cwd}<X className="tab-close" /></button>
        <button type="button" aria-label="New tab" onClick={() => runChip("clear")}><Plus /></button>
        <div className="terminal-chips" aria-label="Suggested commands">
          {["help", "whoami", "projects", "skills", "contact"].map((cmd) => (
            <button key={cmd} type="button" onClick={(event) => { event.stopPropagation(); runChip(cmd); }}>{cmd}</button>
          ))}
        </div>
      </div>
      <div ref={screenRef} className="terminal-screen" role="log" aria-live="polite">
        {entries.map((entry, index) => {
          if (entry.kind === "neofetch") return <Neofetch key={index} />;
          if (entry.kind === "prompt") {
            return (
              <div key={index} className="term-entry">
                <Prompt cwd={entry.cwd} />
                <pre><span className="p-frame">└─</span><span className="p-dollar">$ </span>{entry.command}</pre>
              </div>
            );
          }
          return (
            <pre key={index} className="term-out">
              {entry.line.map((seg, i) => seg.href
                ? <a key={i} className={`tone-${seg.tone ?? "default"}`} href={seg.href} target="_blank" rel="noreferrer">{seg.text}</a>
                : <span key={i} className={`tone-${seg.tone ?? "default"}`}>{seg.text}</span>)}
            </pre>
          );
        })}
        <form className="term-entry term-live" onSubmit={(event) => { event.preventDefault(); execute(); }}>
          <Prompt cwd={cwd} />
          <label>
            <span className="p-frame">└─</span><span className="p-dollar">$ </span>
            <input ref={inputRef} type="text" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKey} autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label="Terminal command" />
          </label>
        </form>
      </div>
    </div>
  );
}
