"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Bell,
  BookOpen,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HelpCircle,
  Layers,
  Library,
  Pause,
  Play,
  PlayCircle,
  Plus,
  RotateCcw,
  Timer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROLES } from "@/constants/roles";

const STORAGE_KEY = "edupulse_focus_timer_v1";

const PRESETS = [
  { label: "Focus", minutes: 25 },
  { label: "Sprint", minutes: 15 },
  { label: "Break", minutes: 5 },
] as const;

interface StoredTimerState {
  durationSec: number;
  remainingSec: number;
  running: boolean;
  lastTickAt: number;
  sessionsCompleted: number;
  dayKey: string;
}

function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

function playBellChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [660, 880].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.08, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.46);
    });
  } catch {
    // Ignore audio context errors when autoplay policy restricts sound
  }
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function LaptopStudyTools({ role }: { role: string }) {
  const [durationSec, setDurationSec] = useState(25 * 60);
  const [remainingSec, setRemainingSec] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate timer state on mount cleanly via microtask
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const today = getTodayKey();
        if (raw) {
          const parsed = JSON.parse(raw) as StoredTimerState;
          const sameDay = parsed.dayKey === today;
          let nextRemaining = parsed.remainingSec ?? 25 * 60;
          let nextRunning = Boolean(parsed.running);
          let nextSessions = sameDay ? parsed.sessionsCompleted || 0 : 0;

          if (nextRunning && parsed.lastTickAt) {
            const elapsed = Math.floor((Date.now() - parsed.lastTickAt) / 1000);
            nextRemaining = Math.max(0, nextRemaining - elapsed);
            if (nextRemaining === 0) {
              nextRunning = false;
              nextSessions += 1;
            }
          }
          setDurationSec(parsed.durationSec || 25 * 60);
          setRemainingSec(nextRemaining);
          setRunning(nextRunning);
          setSessionsCompleted(nextSessions);
        }
      } catch {
        // Ignore storage read errors
      }
      setHydrated(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredTimerState = {
        durationSec,
        remainingSec,
        running,
        lastTickAt: Date.now(),
        sessionsCompleted,
        dayKey: getTodayKey(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors
    }
  }, [hydrated, durationSec, remainingSec, running, sessionsCompleted]);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setSessionsCompleted((s) => s + 1);
          playBellChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [running]);

  if (role !== ROLES.STUDENT) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="hidden md:inline-flex h-9 gap-1.5 px-3 text-xs font-medium"
          >
            <Plus className="h-3.5 w-3.5 text-primary" />
            <span>Quick Create</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuLabel>Create or Post</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/teacher/notifications">
              <Bell className="h-4 w-4 text-primary" />
              Post Announcement
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/teacher/classes">
              <GraduationCap className="h-4 w-4 text-emerald-600" />
              Manage Classes
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/teacher/subjects">
              <BookOpen className="h-4 w-4 text-violet-600" />
              Add Subject
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/teacher/chapters">
              <Layers className="h-4 w-4 text-amber-600" />
              Add Chapter
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/teacher/notes">
              <FileText className="h-4 w-4 text-primary" />
              Upload Note
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/teacher/videos">
              <PlayCircle className="h-4 w-4 text-violet-600" />
              Add Video Lecture
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/teacher/books">
              <Library className="h-4 w-4 text-emerald-600" />
              Upload Book
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/teacher/questions">
              <HelpCircle className="h-4 w-4 text-primary" />
              Add Question
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/teacher/tests">
              <ClipboardCheck className="h-4 w-4 text-amber-600" />
              Create Test
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant={running ? "secondary" : "outline"}
          size="sm"
          className="hidden md:inline-flex h-9 gap-1.5 px-3 text-xs font-medium tabular-nums"
          aria-label="Open study focus timer"
        >
          <span className="relative flex items-center justify-center">
            <Timer className="h-3.5 w-3.5 text-primary" />
            {running ? (
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            ) : null}
          </span>
          <span>{running || remainingSec < durationSec ? formatClock(remainingSec) : "Focus"}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 p-3 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold">Study Focus Clock</p>
            <p className="text-[11px] text-muted-foreground">
              Sessions today: {sessionsCompleted}
            </p>
          </div>
          <Badge variant={running ? "success" : "secondary"}>
            {running ? "Running" : remainingSec === 0 ? "Finished" : "Paused"}
          </Badge>
        </div>

        <div className="rounded-xl border border-border bg-muted/40 py-3 text-center">
          <p className="font-mono text-3xl font-bold tracking-tight">
            {formatClock(remainingSec)}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {PRESETS.map((preset) => {
            const sec = preset.minutes * 60;
            const active = durationSec === sec;
            return (
              <Button
                key={preset.label}
                type="button"
                size="sm"
                variant={active ? "default" : "outline"}
                className="h-8 text-[11px]"
                onClick={(e) => {
                  e.preventDefault();
                  setRunning(false);
                  setDurationSec(sec);
                  setRemainingSec(sec);
                }}
              >
                {preset.minutes}m {preset.label}
              </Button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            className="flex-1 h-8 text-xs"
            onClick={(e) => {
              e.preventDefault();
              if (remainingSec === 0) {
                setRemainingSec(durationSec);
              }
              setRunning((prev) => !prev);
            }}
          >
            {running ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                {remainingSec < durationSec && remainingSec > 0 ? "Resume" : "Start"}
              </>
            )}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-8 px-2.5 text-xs"
            onClick={(e) => {
              e.preventDefault();
              setRunning(false);
              setRemainingSec(durationSec);
            }}
            aria-label="Reset focus timer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
