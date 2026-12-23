"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { AdvisorContext } from "@/lib/advisor";

const STORAGE = "nsm.visitorContext";

type AdvisorValue = {
  context: AdvisorContext;
  updateContext: (patch: Partial<AdvisorContext>) => void;
  isOpen: boolean;
  openChat: (prompt?: string) => void;
  closeChat: () => void;
  pendingPrompt: string | null;
  consumePrompt: () => string | null;
};

const Advisor = createContext<AdvisorValue | null>(null);

export function useAdvisor() {
  const value = useContext(Advisor);
  if (!value) throw new Error("useAdvisor must be used inside Providers");
  return value;
}

export function Providers({ children }: { children: ReactNode }) {
  const [context, setContext] = useState<AdvisorContext>({});
  const [isOpen, setOpen] = useState(false);
  const [pendingPrompt, setPending] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE);
      if (raw) setContext(JSON.parse(raw));
    } catch {
      /* ignore private mode */
    }
  }, []);

  const updateContext = useCallback((patch: Partial<AdvisorContext>) => {
    setContext((current) => {
      const next = { ...current, ...patch };
      try {
        sessionStorage.setItem(STORAGE, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const openChat = useCallback((prompt?: string) => {
    if (prompt) setPending(prompt);
    setOpen(true);
  }, []);

  const consumePrompt = useCallback(() => {
    const prompt = pendingPrompt;
    setPending(null);
    return prompt;
  }, [pendingPrompt]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    if (reduce || mobile) return;
    let dead = false;
    let lenis: { destroy: () => void; raf: (time: number) => void } | null = null;
    let ticker: ((time: number) => void) | null = null;
    let gsapRef: { ticker: { remove: (fn: (time: number) => void) => void; lagSmoothing: (n: number) => void } } | null = null;

    (async () => {
      const [{ default: Lenis }, gsapMod, st] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (dead) return;
      const gsap = gsapMod.default;
      gsap.registerPlugin(st.ScrollTrigger);
      const instance = new Lenis({ lerp: 0.12, anchors: true, autoRaf: false });
      instance.on("scroll", st.ScrollTrigger.update);
      lenis = instance;
      ticker = (time: number) => instance.raf(time * 1000);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
      gsapRef = gsap;
      document.documentElement.classList.add("lenis");
    })();

    return () => {
      dead = true;
      if (ticker && gsapRef) gsapRef.ticker.remove(ticker);
      lenis?.destroy();
      document.documentElement.classList.remove("lenis");
    };
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(any-hover: hover) and (any-pointer: fine)").matches) return;
    const onMove = (event: PointerEvent) => {
      const card = (event.target as HTMLElement | null)?.closest?.(".spotlight");
      if (!card) return;
      const box = card.getBoundingClientRect();
      (card as HTMLElement).style.setProperty("--mx", `${event.clientX - box.left}px`);
      (card as HTMLElement).style.setProperty("--my", `${event.clientY - box.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const value = useMemo(
    () => ({
      context,
      updateContext,
      isOpen,
      openChat,
      closeChat: () => setOpen(false),
      pendingPrompt,
      consumePrompt,
    }),
    [context, updateContext, isOpen, openChat, pendingPrompt, consumePrompt],
  );

  return <Advisor.Provider value={value}>{children}</Advisor.Provider>;
}
