"use client";

import { Bell, CalendarDays, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState } from "react";

const INITIAL_NOTES = [
  { id: 1, title: "Portfolio ready", body: "Open the menu at the top-left, or click a desktop icon.", time: "just now" },
  { id: 2, title: "Open to work", body: "Jon Vic is looking for internships in software engineering, QA, cloud or DevOps.", time: "1 min ago" },
];

export function CalendarPanel({ now, onClose }: { now: Date; onClose: () => void }) {
  const [offset, setOffset] = useState(0);
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const view = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const year = view.getFullYear();
  const month = view.getMonth();
  const firstDay = view.getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: days }, (_, index) => index + 1)];
  const isCurrentMonth = offset === 0;

  return (
    <aside className="panel-popover calendar-popover" aria-label="Calendar and notifications">
      <div className="calendar-column">
        <p className="full-date">{new Intl.DateTimeFormat("en", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now)}</p>
        <p className="big-time">{new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(now)}</p>
        <div className="month-heading">
          <button type="button" onClick={() => setOffset((value) => value - 1)} aria-label="Previous month"><ChevronLeft /></button>
          <button type="button" className="month-label" onClick={() => setOffset(0)} title="Back to today">{new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(view)}</button>
          <button type="button" onClick={() => setOffset((value) => value + 1)} aria-label="Next month"><ChevronRight /></button>
        </div>
        <div className="calendar-grid">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => <b key={day}>{day}</b>)}
          {cells.map((day, index) => <span key={index} className={isCurrentMonth && day === now.getDate() ? "is-today" : ""}>{day}</span>)}
        </div>
        <div className="calendar-footer"><CalendarDays /><span>No events scheduled</span></div>
      </div>
      <div className="notification-column">
        <div className="popover-heading"><strong>Notifications</strong><button type="button" onClick={onClose} aria-label="Close"><X /></button></div>
        {notes.length ? notes.map((note) => (
          <div key={note.id} className="notification-card">
            <span className="note-icon"><Bell /></span>
            <div><strong>{note.title}</strong><p>{note.body}</p><small>{note.time}</small></div>
            <button type="button" onClick={() => setNotes((current) => current.filter((item) => item.id !== note.id))} aria-label="Dismiss"><X /></button>
          </div>
        )) : <p className="no-notes">No new notifications</p>}
        {notes.length ? <button className="clear-notifications" type="button" onClick={() => setNotes([])}>Clear log</button> : null}
      </div>
    </aside>
  );
}
