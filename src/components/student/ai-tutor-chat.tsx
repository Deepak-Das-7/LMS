"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Bot,
  ExternalLink,
  History,
  Lightbulb,
  Loader2,
  MessageSquarePlus,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Volume2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

export interface TutorClassOption {
  _id: string;
  name: string;
  aiTutorEnabled: boolean;
}

export interface TutorSubjectOption {
  _id: string;
  name: string;
  classId?: string;
  className: string;
}

export interface TutorChapterOption {
  _id: string;
  title: string;
  subjectId: string;
}

export interface TutorCitationItem {
  sourceType: "NOTE" | "QUESTION" | "WEB" | "VIDEO";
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
  portalRole = "STUDENT",
  classes = [],
  subjects,
  chapters,
  initialSessions,
  defaultSubjectId = "",
  defaultChapterId = "",
  defaultPrompt = "",
}: {
  portalRole?: "STUDENT" | "TEACHER";
  classes?: TutorClassOption[];
  subjects: TutorSubjectOption[];
  chapters: TutorChapterOption[];
  initialSessions: TutorSessionItem[];
  defaultSubjectId?: string;
  defaultChapterId?: string;
  defaultPrompt?: string;
}) {
  const [classList, setClassList] = useState<TutorClassOption[]>(classes);
  const [sessions, setSessions] = useState<TutorSessionItem[]>(initialSessions);
  const [activeSessionId, setActiveSessionId] = useState<string>(
    initialSessions[0]?._id || ""
  );
  const [messages, setMessages] = useState<TutorMessageItem[]>(
    initialSessions[0]?.messages || []
  );
  const [classId, setClassId] = useState<string>("");
  const [subjectId, setSubjectId] = useState(
    defaultSubjectId || initialSessions[0]?.subjectId || ""
  );
  const [chapterId, setChapterId] = useState(
    defaultChapterId || initialSessions[0]?.chapterId || ""
  );
  const [hintOnly, setHintOnly] = useState(false);
  const [includeWeb, setIncludeWeb] = useState(true);
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [sending, setSending] = useState(false);
  const [providerLabel, setProviderLabel] = useState<string>("");
  const [hintModeServer, setHintModeServer] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [togglingClassId, setTogglingClassId] = useState<string | null>(null);

  const filteredSubjects = classId
    ? subjects.filter((s) => !s.classId || s.classId === classId)
    : subjects;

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

  async function toggleClassAiTutor(cls: TutorClassOption) {
    setTogglingClassId(cls._id);
    try {
      const nextVal = !cls.aiTutorEnabled;
      const res = await fetch(`/api/classes/${cls._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ aiTutorEnabled: nextVal }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not update class AI Tutor setting");
        return;
      }
      setClassList((prev) =>
        prev.map((c) => (c._id === cls._id ? { ...c, aiTutorEnabled: nextVal } : c))
      );
      toast.success(
        `${cls.name}: AI Tutor ${nextVal ? "enabled" : "disabled"} for students`
      );
    } finally {
      setTogglingClassId(null);
    }
  }

  async function handleReadAloud(text: string, idx: number) {
    if (speakingIdx !== null) return;
    setSpeakingIdx(idx);
    try {
      const res = await fetch("/api/ai/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.slice(0, 1400) }),
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.onended = () => {
          URL.revokeObjectURL(url);
          setSpeakingIdx(null);
        };
        audio.onerror = () => {
          URL.revokeObjectURL(url);
          setSpeakingIdx(null);
        };
        await audio.play();
        return;
      }
      throw new Error("Upstream TTS unavailable");
    } catch {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(text.slice(0, 800));
        utt.onend = () => setSpeakingIdx(null);
        utt.onerror = () => setSpeakingIdx(null);
        window.speechSynthesis.speak(utt);
        toast.info("Playing browser speech fallback (free experimental voice)");
      } else {
        toast.error("Voice playback unavailable in this browser");
        setSpeakingIdx(null);
      }
    }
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
      const res = await fetch("/api/ai/ai-tutor".replace("/api/ai/ai-tutor", "/api/ai-tutor"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: text,
          sessionId: activeSessionId || undefined,
          classId: classId || undefined,
          subjectId: subjectId || undefined,
          chapterId: chapterId || undefined,
          hintOnly,
          includeWeb,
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
        model?: string;
        hintModeActive?: boolean;
        messages: TutorMessageItem[];
      };

      setActiveSessionId(data.sessionId);
      setMessages(data.messages || []);
      setProviderLabel(
        data.model ? `${data.provider} (${data.model})` : data.provider || "local-rag"
      );
      setHintModeServer(Boolean(data.hintModeActive));
      setSessions((prev) => {
        const updated: TutorSessionItem = {
          _id: data.sessionId,
          title: data.title,
          subjectId,
          chapterId,
          messages: data.messages,
        };
        const rest = prev.filter((s) => s._id !== data.sessionId);
        return [updated, ...rest].slice(0, 12);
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
      <div className="rounded-xl md:rounded-2xl border border-border bg-gradient-to-r from-primary/10 via-accent/35 to-card p-3.5 md:p-5 space-y-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Bot className="h-3.5 w-3.5 text-primary" />
                {portalRole === "TEACHER"
                  ? "AI Teacher Assistant & Sandbox"
                  : "Curriculum-Grounded AI Tutor"}
              </Badge>
              {providerLabel && (
                <Badge variant="outline" className="text-[11px]">
                  Engine: {providerLabel}
                </Badge>
              )}
              {(hintOnly || hintModeServer) && (
                <Badge variant="warning" className="gap-1 text-[11px]">
                  <ShieldCheck className="h-3 w-3" />
                  Hint Mode (Test Protection)
                </Badge>
              )}
            </div>
            <h1 className="text-lg md:text-2xl font-bold tracking-tight">
              <BookOpen className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-sky-500" aria-hidden="true" />
              {portalRole === "TEACHER"
                ? "AI Teacher Workbench & Class Tutor Controls"
                : "Ask Anything from Your Enrolled Notes & Question Bank"}
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground">
              Grounded via cosine/lexical retrieval with source citations, prompt-injection defense, and automatic hint protection during live tests.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={startNewSession}>
            <MessageSquarePlus className="h-4 w-4" />
            New Chat
          </Button>
        </div>

        {portalRole === "TEACHER" && classList.length > 0 && (
          <div className="rounded-xl border border-border bg-background/70 p-2.5 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-muted-foreground mr-1">
              Student AI Tutor Access per Class:
            </span>
            {classList.map((c) => (
              <button
                key={c._id}
                type="button"
                disabled={togglingClassId === c._id}
                onClick={() => void toggleClassAiTutor(c)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer",
                  c.aiTutorEnabled
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : "border-border bg-muted text-muted-foreground"
                )}
              >
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    c.aiTutorEnabled ? "bg-emerald-500" : "bg-muted-foreground"
                  )}
                />
                {c.name}: {c.aiTutorEnabled ? "Enabled" : "Disabled"}
              </button>
            ))}
          </div>
        )}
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
                Ask your first syllabus question to start a saved thread.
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
          <CardHeader className="p-3 md:p-4 border-b border-border grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 items-center">
            {classList.length === 0 && portalRole === "TEACHER" && (
              <div className="col-span-full rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span>No classes or subjects exist in this workspace yet.</span>
                <Link
                  href="/teacher/ai-studio"
                  className="font-semibold text-primary hover:underline"
                >
                  Setup Classes &amp; Syllabus in AI Content Studio →
                </Link>
              </div>
            )}
            {classList.length > 0 && (
              <select
                value={classId}
                onChange={(e) => {
                  setClassId(e.target.value);
                  setSubjectId("");
                  setChapterId("");
                }}
                aria-label="Scope by class"
                className="h-9 rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
              >
                <option value="">All Classes</option>
                {classList.map((cls) => (
                  <option key={cls._id} value={cls._id}>
                    {cls.name} {!cls.aiTutorEnabled ? "(Disabled)" : ""}
                  </option>
                ))}
              </select>
            )}

            <select
              value={subjectId}
              onChange={(e) => {
                setSubjectId(e.target.value);
                setChapterId("");
              }}
              aria-label="Scope by subject"
              className="h-9 rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
            >
              <option value="">All Subjects</option>
              {filteredSubjects.map((sub) => (
                <option key={sub._id} value={sub._id}>
                  {sub.name} ({sub.className})
                </option>
              ))}
            </select>

            <select
              value={chapterId}
              onChange={(e) => setChapterId(e.target.value)}
              aria-label="Scope by chapter"
              className="h-9 rounded-lg border border-input bg-background px-2.5 text-xs md:text-sm"
            >
              <option value="">All Chapters</option>
              {filteredChapters.map((ch) => (
                <option key={ch._id} value={ch._id}>
                  {ch.title}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-input px-2.5 h-9 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={hintOnly}
                  onChange={(e) => setHintOnly(e.target.checked)}
                />
                <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                <span>Hint Coach</span>
              </label>
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-input px-2.5 h-9 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeWeb}
                  onChange={(e) => setIncludeWeb(e.target.checked)}
                />
                <span>Web Search</span>
              </label>
            </div>
          </CardHeader>

          <CardContent className="p-3 md:p-5 flex-1 flex flex-col gap-4">
            <div className="min-h-[320px] max-h-[520px] overflow-y-auto space-y-3 pr-1">
              {messages.length === 0 ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div className="space-y-1 max-w-md mx-auto">
                    <p className="text-sm font-semibold">Ready when you are!</p>
                    <p className="text-xs text-muted-foreground">
                      Pick a starter prompt below or ask any syllabus concept. Out-of-syllabus queries and injection attempts are automatically refused.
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

                    {msg.role === "assistant" && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <button
                          type="button"
                          onClick={() => void handleReadAloud(msg.content, index)}
                          disabled={speakingIdx !== null}
                          className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] text-muted-foreground hover:border-primary/50 hover:text-foreground transition cursor-pointer"
                          title="Free-tier Edge TTS audio playback"
                        >
                          {speakingIdx === index ? (
                            <Loader2 className="h-3 w-3 animate-spin text-primary" />
                          ) : (
                            <Volume2 className="h-3 w-3 text-primary" />
                          )}
                          Read Aloud (Experimental)
                        </button>

                        {msg.citations?.map((cit) => {
                          const isExternal = cit.href.startsWith("http");
                          if (isExternal) {
                            return (
                              <a
                                key={`${cit.sourceType}-${cit.sourceId}`}
                                href={cit.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] text-muted-foreground hover:border-primary/50 hover:text-foreground transition"
                                title={cit.snippet}
                              >
                                <Badge variant="outline" className="text-[9px] py-0 px-1">
                                  {cit.sourceType}
                                </Badge>
                                <span className="max-w-[180px] truncate">{cit.title}</span>
                                <ExternalLink className="h-2.5 w-2.5" />
                              </a>
                            );
                          }
                          return (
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
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))
              )}

              {sending && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground px-2">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  Retrieving chapter notes &amp; question bank...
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
                placeholder="Ask a doubt grounded in your syllabus (Enter to send)..."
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
