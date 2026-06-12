import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

type Mode = "auto" | "on" | "off";
const STORAGE_KEY = "olyx:reduced-motion";

type Ctx = {
  mode: Mode;
  reduced: boolean;
  setMode: (m: Mode) => void;
  toggle: () => void;
};

const ReducedMotionContext = createContext<Ctx | null>(null);

function systemPrefersReduced(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

export function ReducedMotionProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>("auto");
  const [systemReduced, setSystemReduced] = useState<boolean>(false);

  // Initial load from storage + system
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Mode | null;
      if (stored === "on" || stored === "off" || stored === "auto") setModeState(stored);
    } catch {
      /* ignore */
    }
    setSystemReduced(systemPrefersReduced());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setSystemReduced(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const reduced = mode === "on" || (mode === "auto" && systemReduced);

  // Reflect on <html> so global CSS can react
  useEffect(() => {
    const root = document.documentElement;
    if (reduced) root.setAttribute("data-reduced-motion", "true");
    else root.removeAttribute("data-reduced-motion");
  }, [reduced]);

  const setMode = useCallback((m: Mode) => {
    setModeState(m);
    try {
      localStorage.setItem(STORAGE_KEY, m);
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = useCallback(() => {
    setMode(reduced ? "off" : "on");
  }, [reduced, setMode]);

  return (
    <ReducedMotionContext.Provider value={{ mode, reduced, setMode, toggle }}>
      {children}
    </ReducedMotionContext.Provider>
  );
}

export function useReducedMotion(): Ctx {
  const ctx = useContext(ReducedMotionContext);
  if (!ctx) {
    // Safe fallback when used outside provider (e.g. tests / SSR)
    return {
      mode: "auto",
      reduced: systemPrefersReduced(),
      setMode: () => {},
      toggle: () => {},
    };
  }
  return ctx;
}
