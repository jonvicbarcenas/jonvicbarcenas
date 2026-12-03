import { ChevronDown, ChevronUp, Copy, X } from "lucide-react";
import { useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import type { DesktopWindow as DesktopWindowModel, WindowId } from "../desktop.types";

type DesktopWindowProps = {
  item: DesktopWindowModel;
  focused: boolean;
  /** Changes whenever this window should take keyboard focus. */
  focusSignal?: number;
  children: ReactNode;
  updateWindow: (id: WindowId, changes: Partial<DesktopWindowModel>) => void;
  raiseWindow: (id: WindowId, restore?: boolean) => void;
  startDrag: (event: ReactPointerEvent<HTMLDivElement>, item: DesktopWindowModel) => void;
  moveDrag: (event: ReactPointerEvent<HTMLDivElement>) => void;
  stopDrag: () => void;
};

export function DesktopWindow({ item, focused, focusSignal, children, updateWindow, raiseWindow, startDrag, moveDrag, stopDrag }: DesktopWindowProps) {
  const Icon = item.icon;
  const ref = useRef<HTMLElement | null>(null);
  const toggleMax = () => updateWindow(item.id, { isMaximized: !item.isMaximized });
  const titleId = `window-title-${item.id}`;

  useEffect(() => {
    if (!focusSignal || !ref.current) return;
    // Wait a frame so the window is painted before focus lands in it.
    const frame = window.requestAnimationFrame(() => ref.current?.focus({ preventScroll: true }));
    return () => window.cancelAnimationFrame(frame);
  }, [focusSignal]);

  return (
    <section
      ref={ref}
      id={`window-${item.id}`}
      tabIndex={-1}
      role="region"
      aria-labelledby={titleId}
      className={`desktop-window ${item.className} ${focused ? "is-focused" : ""} ${item.isMaximized ? "is-maximized" : ""}`}
      style={item.isMaximized ? { zIndex: item.zIndex } : { left: item.x, top: item.y, width: item.width, height: item.height, zIndex: item.zIndex }}
      onPointerDown={() => raiseWindow(item.id, false)}
      onFocus={() => { if (!focused) raiseWindow(item.id, false); }}
    >
      <div className="window-header" onPointerDown={(event) => startDrag(event, item)} onPointerMove={moveDrag} onPointerUp={stopDrag} onPointerCancel={stopDrag} onDoubleClick={toggleMax}>
        <span className="window-app-icon"><Icon aria-hidden="true" /></span>
        <div className="window-heading">
          <strong id={titleId}>{item.title}</strong>
          <span aria-hidden="true">— {item.subtitle}</span>
        </div>
        <div className="window-controls" onPointerDown={(event) => event.stopPropagation()}>
          <button className="window-minimize" type="button" onClick={() => updateWindow(item.id, { isMinimized: true })} aria-label={`Minimize ${item.title}`} title="Minimize"><ChevronDown aria-hidden="true" /></button>
          <button className="window-maximize" type="button" onClick={toggleMax} aria-label={`${item.isMaximized ? "Restore" : "Maximize"} ${item.title}`} title={item.isMaximized ? "Restore" : "Maximize"}>{item.isMaximized ? <Copy aria-hidden="true" /> : <ChevronUp aria-hidden="true" />}</button>
          <button className="close-window" type="button" onClick={() => updateWindow(item.id, { isOpen: false, isMaximized: false })} aria-label={`Close ${item.title}`} title="Close (Esc)"><X aria-hidden="true" /></button>
        </div>
      </div>
      <div className="window-content">{children}</div>
    </section>
  );
}
