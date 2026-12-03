"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

export function LockScreen({ now, onUnlock }: { now: Date | null; onUnlock: () => void }) {
  useEffect(() => {
    const handle = (event: KeyboardEvent) => { if (event.key === "Enter" || event.key === " ") onUnlock(); };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [onUnlock]);

  return (
    <div className="lock-screen" role="dialog" aria-label="Screen locked">
      <div className="lock-clock">
        <strong>{now ? new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit", hour12: false }).format(now) : "--:--"}</strong>
        <span>{now ? new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(now) : ""}</span>
      </div>
      <div className="lock-card">
        <Image src="/image.jpg" alt="" width={84} height={84} />
        <strong>Jon Vic Barcenas</strong>
        <span>jonvic@portfolio</span>
        <button type="button" onClick={onUnlock} autoFocus>
          <span>Click to unlock</span><ArrowRight />
        </button>
      </div>
      <p>Press Enter to unlock</p>
    </div>
  );
}
