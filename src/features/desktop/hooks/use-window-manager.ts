"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { APP_META, PANEL_HEIGHT, WINDOW_SEED } from "../desktop.data";
import type { DesktopWindow, WindowId } from "../desktop.types";

/** Keep a window inside the visible desktop area. */
function fitToViewport(item: DesktopWindow): DesktopWindow {
  if (typeof window === "undefined") return item;
  const maxW = window.innerWidth - 24;
  const maxH = window.innerHeight - PANEL_HEIGHT - 24;
  const width = Math.max(320, Math.min(item.width, maxW));
  const height = Math.max(260, Math.min(item.height, maxH));
  const x = Math.max(12, Math.min(item.x, window.innerWidth - width - 12));
  const y = Math.max(10, Math.min(item.y, window.innerHeight - PANEL_HEIGHT - height - 10));
  return { ...item, width, height, x, y };
}

export function useWindowManager() {
  const [windows, setWindows] = useState(() => WINDOW_SEED.map((item) => ({ ...item })));
  const zIndexRef = useRef(20);
  const dragRef = useRef<{ id: WindowId; startX: number; startY: number; x: number; y: number } | null>(null);

  const raiseWindow = useCallback((id: WindowId, restore = true) => {
    const nextZ = ++zIndexRef.current;
    setWindows((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        const opening = !item.isOpen;
        const next = {
          ...item,
          zIndex: nextZ,
          isOpen: true,
          isMinimized: restore ? false : item.isMinimized,
        };
        return opening ? fitToViewport(next) : next;
      }),
    );
  }, []);

  // The window that should receive keyboard focus once it has rendered.
  const [focusRequest, setFocusRequest] = useState<{ id: WindowId; seq: number } | null>(null);

  const openWindow = useCallback(
    (id: WindowId) => {
      raiseWindow(id);
      setFocusRequest((current) => ({ id, seq: (current?.seq ?? 0) + 1 }));
      window.history.replaceState(null, "", `#${id}`);
    },
    [raiseWindow],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setWindows((current) => current.map((item) => (item.isOpen ? fitToViewport(item) : item)));
      const hash = window.location.hash.replace("#", "") as WindowId;
      if (APP_META.some((app) => app.id === hash)) raiseWindow(hash);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [raiseWindow]);

  const focusedId = useMemo(() => {
    return windows
      .filter((item) => item.isOpen && !item.isMinimized)
      .toSorted((a, b) => b.zIndex - a.zIndex)[0]?.id;
  }, [windows]);

  const toggleDockApp = (id: WindowId) => {
    const target = windows.find((item) => item.id === id);
    if (!target?.isOpen || target.isMinimized || focusedId !== id) {
      openWindow(id);
      return;
    }
    setWindows((current) => current.map((item) => (item.id === id ? { ...item, isMinimized: true } : item)));
  };

  const updateWindow = useCallback((id: WindowId, changes: Partial<DesktopWindow>) => {
    setWindows((current) => current.map((item) => (item.id === id ? { ...item, ...changes } : item)));
  }, []);

  /** Close the frontmost window and hand focus to the next one, if any. */
  const closeFocused = useCallback(() => {
    if (!focusedId) return false;
    const next = windows
      .filter((item) => item.isOpen && !item.isMinimized && item.id !== focusedId)
      .toSorted((a, b) => b.zIndex - a.zIndex)[0]?.id;
    setWindows((current) => current.map((item) => (item.id === focusedId ? { ...item, isOpen: false, isMaximized: false } : item)));
    if (next) setFocusRequest((current) => ({ id: next, seq: (current?.seq ?? 0) + 1 }));
    window.history.replaceState(null, "", next ? `#${next}` : window.location.pathname);
    return true;
  }, [focusedId, windows]);

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>, item: DesktopWindow) => {
    if (event.button !== 0 || item.isMaximized || window.innerWidth < 760) return;
    raiseWindow(item.id, false);
    dragRef.current = { id: item.id, startX: event.clientX, startY: event.clientY, x: item.x, y: item.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const nextX = Math.max(-280, Math.min(window.innerWidth - 110, drag.x + event.clientX - drag.startX));
    const nextY = Math.max(0, Math.min(window.innerHeight - PANEL_HEIGHT - 60, drag.y + event.clientY - drag.startY));
    setWindows((current) => current.map((item) => (item.id === drag.id ? { ...item, x: nextX, y: nextY } : item)));
  };

  const stopDrag = () => {
    dragRef.current = null;
  };

  return {
    windows,
    setWindows,
    updateWindow,
    focusedId,
    focusRequest,
    closeFocused,
    raiseWindow,
    openWindow,
    toggleDockApp,
    startDrag,
    moveDrag,
    stopDrag,
  };
}
