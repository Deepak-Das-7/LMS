"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Bot,
  ExternalLink,
  History,
  Loader2,
  MessageSquarePlus,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

export interface TutorSubjectOption {
  _id: string;
  name: string;
  className: string;
}

export interface TutorChapterOption {
  _id: string;
  title: string;
  subjectId: string;
}

export interface TutorCitationItem {
  sourceType: "NOTE" | "QUESTION";
  sourceId: string;
  title: string;
  href: string;
  snippet: string;
}

export interface TutorMessageItem {
  role: "user" | "assistant";
  content: string;
  citations: TutorCitationItem[];
  createdAt?: string;
}

export interface TutorSessionItem {
  _id: string;
  title: string;
  subjectId?: string;
  chapterId?: string;
  messages: TutorMessageItem[];
  updatedAt?: string;
}

const STARTER_PROMPTS = [
  "Summarize the core formulas and rules in this chapter",
  "Explain the step-by-step solved example concepts simply",
  "What common exam mistakes should I avoid here?",
  "Give me 3 quick revision takeaways with definitions",
];

export function AiTutorChat({
  subjects,
  chapters,
  initialSessions,
  defaultSubjectId = "",
  defaultChapterId = "",
  defaultPrompt = "",
}: {
  subjects: TutorSubjectOption[];
  chapters: TutorChapterOption[];
  initialSessions: TutorSessionItem[];
  defaultSubjectId?: string;
  defaultChapterId?: string;
  defaultPrompt?: string;
}) {
  const [sessions, setSessions] = useState<TutorSessionItem[]>(initialSessions);
  const [activeSessionId, setActiveSessionId] = useState<string>(
    initialSessions[0]?._id || ""
  );
  const [messages, setMessages] = useState<TutorMessageItem[]>(
    initialSessions[0]?.messages || []
  );
  const [subjectId, setSubjectId] = useState(
    defaultSubjectId || initialSessions[0]?.subjectId || ""
  );
  const [chapterId, setChapterId] = useState(
    defaultChapterId || initialSessions[0]?.chapterId || ""
  );
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [sending, setSending] = useState(false);
  const [providerLabel, setProviderLabel] = useState<string>("");

  const filteredChapters = subjectId
    ? chapters.filter((c) => c.subjectId === subjectId)
    : chapters;

  function startNewSession() {
    setActiveSessionId("");
    setMessages([]);
    setProviderLabel("");
  }

  function selectSession(session: TutorSessionItem) {
    setActiveSessionId(session._id);
    setMessages(session.messages || []);
    if (session.subjectId) setSubjectId(session.subjectId);
    if (session.chapterId) setChapterId(session.chapterId);
  }

  async function handleDeleteSession(id: string) {
    try {
      const res = await fetch(`/api/ai-tutor?sessionId=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        toast.error("Could not delete session");
        return;
      }
      setSessions((prev) => prev.filter((s) => s._id !== id));
      if (activeSessionId === id) {
        startNewSession();
      }
      toast.success("Conversation removed");
    } catch {
      toast.error("Network error deleting session");
    }
  }

  async function submitPrompt(overridePrompt?: string) {
    const text = (overridePrompt ?? prompt).trim();
    if (text.length < 2 || sending) {
      if (text.length < 2) toast.error("Type at least 2 characters to ask");
      return;
    }

    const optimisticUser: TutorMessageItem = {
      role: "user",
      content: text,
      citations: [],
    };
    setMessages((prev) => [...prev, optimisticUser]);
    if (!overridePrompt) setPrompt("");
    setSending(true);

    try {
      const res = await fetch("/api/ai-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: text,
          sessionId: activeSessionId || undefined,
          subjectId: subjectId || undefined,
          chapterId: chapterId || undefined,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "AI Tutor could not answer right now");
        setMessages((prev) => prev.slice(0, -1));
        return;
      }

      const data = payload.data as {
        sessionId: string;
        title: string;
        provider: string;
        messages: TutorMessageItem[];
      };

      setActiveSessionId(data.sessionId);
      setMessages(data.messages || []);
      setProviderLabel(data.provider || "local-rag");
      setSessions((prev) => {
        const updated: TutorSessionItem = {
          _id: data.sessionId,
          title: data.title,
          subjectId,
          chapterId,
          messages: data.messages,
        };
        const rest = prev.filter((s) => s._id !== data.sessionId);
        return [updated, ...rest].slice(0, 10);
      });
    } catch {
      toast.error("Could not reach AI Tutor endpoint");
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl md:rounded-2xl border border-border bg-gradient-to-r from-primary/10 via-accent/35 to-card p-3.5 md:p-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="gap-1">
              <Bot className="h-3.5 w-3.5 text-primary" />
              Curriculum-Grounded AI Tutor
            </Badge>
            {providerLabel && (
              <Badge variant="outline" className="text-[11px]">
                Engine: {providerLabel === "gemini" ? "Gemini RAG" : "Local Syllabus RAG"}
              </Badge>
            )}
          </div>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight">
            Ask Anything from Your Enrolled Notes &amp; Question Bank
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            Answers cite your organization&apos;s published chapter notes and practice explanations directly.
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={startNewSession}>
          <MessageSquarePlus className="h-4 w-4" />
          New Chat
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-4">
        <Card className="h-fit">
          <CardHeader className="p-3.5 pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <History className="h-4 w-4 text-primary" />
              Recent Sessions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-3 pt-1 space-y-1.5">
            {sessions.length === 0 ? (
              <p className="text-xs text-muted-foreground py-3 text-center">
                Ask your first study question to start a saved thread.
              </p>
            ) : (
              sessions.map((s) => (
                <div
                  key={s._id}
                  className={cn(
                    "group flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-xs transition",
                    activeSessionId === s._id
                      ? "border-primary/40 bg-primary/10 font-medium"
                      : "border-transparent hover:bg-accent/50"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => selectSession(s)}
                    className="flex-1 text-left truncate cursor-pointer"
                    title={s.title}
                  >
                    {s.title}
                  </button>
                  <button
                    type="button"
                    aria-label="Delete conversation"
                    onClick={() => void handleDeleteSession(s._id)}
                    className="opacity-70 hover:opacity-100 text-muted-foreground hover:text-destructive cursor-pointer shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader className="p-3 md:p-4 border-b border-border flex flex-col gap-2 sm:flex-row sm:items-center">
            <select
              value={subjectId}
              onChange={(e) => {
                setSubjectId(e.target.value);
                setChapterId("");
              }}
              aria-label="Scope by subject"
              className="h-9 rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm flex-1"
            >
              <option value="">All Enrolled Subjects</option>
              {subjects.map((sub) => (
                <option key={sub._id} value={sub._id}>
                  {sub.name} ({sub.className})
                </option>
              ))}
            </select>

            <select
              value={chapterId}
              onChange={(e) => setChapterId(e.target.value)}
              aria-label="Scope by chapter"
              className="h-9 rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm flex-1"
            >
              <option value="">All Chapters</option>
              {filteredChapters.map((ch) => (
                <option key={ch._id} value={ch._id}>
                  {ch.title}
                </option>
              ))}
            </select>
          </CardHeader>

          <CardContent className="p-3 md:p-5 flex-1 flex flex-col gap-4">
            <div className="min-h-[320px] max-h-[520px] overflow-y-auto space-y-3 pr-1">
              {messages.length === 0 ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div className="space-y-1 max-w-md mx-auto">
                    <p className="text-sm font-semibold">
                      Ready when you are!
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Pick a starter prompt below or type any concept, theorem, or formula from your syllabus.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-2xl mx-auto">
                    {STARTER_PROMPTS.map((starter) => (
                      <button
                        key={starter}
                        type="button"
                        onClick={() => void submitPrompt(starter)}
                        className="text-left rounded-xl border border-border bg-card hover:border-primary/40 hover:bg-accent/40 p-2.5 text-xs transition cursor-pointer"
                      >
                        {starter}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg, index) => (
                  <div
                    key={`${msg.role}-${index}`}
                    className={cn(
                      "flex flex-col gap-1.5 max-w-[92%] md:max-w-[85%]",
                      msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                    )}
                  >
                    <div
                      className={cn(
                        "rounded-2xl px-3.5 py-2.5 text-xs md:text-sm whitespace-pre-wrap leading-relaxed",
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "border border-border bg-muted/40 text-foreground"
                      )}
                    >
                      {msg.content}
                    </div>

                    {msg.role === "assistant" && msg.citations?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {msg.citations.map((cit) => (
                          <Link
                            key={`${cit.sourceType}-${cit.sourceId}`}
                            href={cit.href}
                            className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] text-muted-foreground hover:border-primary/50 hover:text-foreground transition"
                            title={cit.snippet}
                          >
                            <BookOpen className="h-3 w-3 text-primary" />
                            <span className="max-w-[180px] truncate">{cit.title}</span>
                            <ExternalLink className="h-2.5 w-2.5" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}

              {sending && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground px-2">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  Searching your chapter notes &amp; question bank...
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void submitPrompt();
              }}
              className="flex gap-2 pt-2 border-t border-border"
            >
              <textarea
                rows={2}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void submitPrompt();
                  }
                }}
                placeholder="Ask a doubt from your notes (Press Enter to send, Shift+Enter for new line)..."
                className="flex-1 resize-none rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <Button
                type="submit"
                disabled={sending || prompt.trim().length < 2}
                className="h-auto px-4 shrink-0"
              >
                {sending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span className="hidden sm:inline">Ask</span>
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
