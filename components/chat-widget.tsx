"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdvisor } from "@/components/providers";
import type { ChatMessage } from "@/lib/advisor";

const greeting: ChatMessage = {
  role: "assistant",
  content:
    "Hi, I’m the NSM AI Advisor. Tell me about a workflow that slows your team down, and I’ll suggest where AI or automation could help (and what it might save).",
};

const starters = [
  "Where should we start with AI?",
  "Estimate ROI for 10 people, 8 hrs/week, $35/hr",
  "How do you handle data security?",
  "Book a strategy call",
];

const CHAT_KEY = "nsm.chat";
const HANDOFF_KEY = "nsm.chatHandoff";
const CHAT_LIMIT = 8000;

function chatBody(messages: { role: string; content: string }[], context: unknown) {
  let history = messages.slice(-12).map((message) => ({
    role: message.role,
    content: message.content.slice(0, 2000),
  }));
  let body = JSON.stringify({ messages: history, context });
  while (body.length > CHAT_LIMIT && history.length > 1) {
    history = history.slice(1);
    body = JSON.stringify({ messages: history, context });
  }
  if (body.length > CHAT_LIMIT && history[0]) {
    const overflow = body.length - CHAT_LIMIT;
    history = [{ ...history[0], content: history[0].content.slice(0, Math.max(0, history[0].content.length - overflow)) }];
    body = JSON.stringify({ messages: history, context });
  }
  return body;
}

type Shown = { role: "user" | "assistant"; content: string; link?: { href: string; label: string } };

export function ChatWidget() {
  const pathname = usePathname();
  const { isOpen, openChat, closeChat, context, pendingPrompt, consumePrompt } = useAdvisor();
  const [messages, setMessages] = useState<Shown[]>([greeting]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const scroller = useRef<HTMLDivElement | null>(null);
  const input = useRef<HTMLTextAreaElement | null>(null);
  const launcher = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(CHAT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length) setMessages(parsed as Shown[]);
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(CHAT_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      /* ignore */
    }
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [messages, busy, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeChat();
        requestAnimationFrame(() => launcher.current?.focus());
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeChat]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const next = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(next);
    setDraft("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: chatBody(
          next.filter((message) => message !== greeting).map(({ role, content }) => ({ role, content })),
          { ...context, page: pathname },
        ),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 429) {
        setMessages((current) => [
          ...current,
          {
            role: "assistant",
            content: "You've sent quite a few messages. Give it a few minutes, or book a call and we'll continue there.",
            link: { href: "/contact?from=chat", label: "Book a strategy call" },
          },
        ]);
        return;
      }
      if (!response.ok) throw new Error(data.error || "Request failed");
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.reply,
          link: data.link?.href?.startsWith("/") ? data.link : undefined,
        },
      ]);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Request failed";
      setMessages((current) => [
        ...current,
        { role: "assistant", content: `Sorry, I hit a problem: ${message}. You can also reach us via the Contact page.` },
      ]);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    input.current?.focus();
    if (pendingPrompt) {
      const prompt = consumePrompt();
      if (prompt) void send(prompt);
    }
    // send identity changes too often; this should only fire when the panel opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const chips = [
    context.assessment && `Readiness L${context.assessment.level} ${context.assessment.levelName}`,
    context.project && `Project ${Math.round(context.project.pct)}%`,
    context.roi && `ROI saved`,
    context.blueprint && context.blueprint.title,
  ].filter(Boolean) as string[];

  return (
    <>
      {!isOpen && (
        <button
          className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-lg"
          ref={launcher}
          aria-label="Open NSM AI Advisor"
          onClick={() => openChat()}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
          </svg>
        </button>
      )}
      {isOpen && (
        <section
          className="fixed inset-x-3 bottom-4 top-24 z-50 flex flex-col overflow-hidden rounded-[28px] bg-white text-ink shadow-2xl sm:inset-x-auto sm:right-5 sm:w-[420px]"
          role="dialog"
          aria-modal="false"
          aria-label="NSM AI Advisor"
        >
          <header className="flex items-center justify-between gap-3 border-b border-black/10 px-4 py-3">
            <div>
              <strong className="block text-[16px]">NSM AI Advisor</strong>
              <span className="text-[13px] text-black/70">Typically replies instantly</span>
            </div>
            <div className="flex gap-2">
              <button
                className="rounded-full border border-black/10 px-3 py-1 text-[13px]"
                onClick={() => setMessages([greeting])}
              >
                New chat
              </button>
              <button className="rounded-full border border-black/10 px-3 py-1 text-[13px]" onClick={() => { closeChat(); requestAnimationFrame(() => launcher.current?.focus()); }} aria-label="Close chat">
                Close
              </button>
            </div>
          </header>
          {chips.length > 0 && (
            <div className="flex flex-wrap gap-2 border-b border-black/10 px-4 py-2">
              {chips.map((chip) => (
                <span key={chip} className="rounded-full bg-mist px-2 py-1 text-[12px]">
                  {chip}
                </span>
              ))}
            </div>
          )}
          <div data-lenis-prevent ref={scroller} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`whitespace-pre-wrap rounded-3xl px-4 py-3 text-[15px] leading-relaxed ${
                  message.role === "user" ? "ml-8 bg-black text-white" : "mr-6 bg-mist text-ink"
                }`}
              >
                <p>{message.content}</p>
                {message.link && (
                  <Link
                    href={message.link.href}
                    className="pill-dark mt-3"
                    onClick={() => {
                      const note = messages
                        .filter((item) => item.role === "user")
                        .slice(-4)
                        .map((item) => item.content)
                        .join("\n")
                        .slice(0, 1500);
                      try {
                        sessionStorage.setItem(HANDOFF_KEY, note);
                      } catch {
                        /* ignore */
                      }
                    }}
                  >
                    {message.link.label}
                  </Link>
                )}
              </div>
            ))}
            {busy && <p className="text-[14px] text-black/70">Thinking…</p>}
            {messages.length < 3 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {starters.map((starter) => (
                  <button key={starter} className="chip" onClick={() => void send(starter)}>
                    {starter}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            className="flex items-end gap-2 border-t border-black/10 p-3"
            onSubmit={(event) => {
              event.preventDefault();
              void send(draft);
            }}
          >
            <label className="sr-only" htmlFor="advisor-input">
              Message the NSM AI Advisor
            </label>
            <textarea
              id="advisor-input"
              ref={input}
              value={draft}
              rows={2}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void send(draft);
                }
              }}
              placeholder="Describe a workflow…"
              className="min-h-[52px] min-w-0 flex-1 resize-none rounded-2xl border border-black/10 px-3 py-2 text-[16px] text-ink"
            />
            <button className="pill" type="submit" disabled={busy}>
              Send
            </button>
          </form>
        </section>
      )}
    </>
  );
}
