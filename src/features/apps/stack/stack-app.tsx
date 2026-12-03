import { Search, X } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import type { StackSection } from "./stack.types";

type StackAppProps = {
  query: string;
  setQuery: (value: string) => void;
  sections: StackSection[];
};

export function StackApp({ query, setQuery, sections }: StackAppProps) {
  return (
    <div className="stack-app">
      <div className="app-toolbar stack-toolbar">
        <strong>Tool Stack</strong>
        <label className="toolbar-search">
          <Search aria-hidden="true" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search technologies" aria-label="Search technologies" />
          {query ? <button type="button" onClick={() => setQuery("")} aria-label="Clear technology search"><X /></button> : null}
        </label>
      </div>

      <div className="stack-scroll app-scroll">
        <header className="page-head">
          <h2>Tools I build with</h2>
          <p>What I reach for across interfaces, APIs, mobile, data and delivery.</p>
        </header>

        {sections.length ? sections.map((section) => (
          <section className="stack-section" key={section.title}>
            <h3>{section.title}</h3>
            <ul className="stack-list">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.name}>
                    <Icon aria-hidden="true" />
                    <strong>{item.name}</strong>
                    <span className="stack-level">{item.level}</span>
                    <p>{item.description}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        )) : <EmptyState title="No technologies found" body="Try React, Java, Kotlin, Python, API, database, or AI." onReset={() => setQuery("")} />}
      </div>
    </div>
  );
}
