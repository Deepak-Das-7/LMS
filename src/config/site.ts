export function getSiteBaseUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_APP_URL,
    process.env.RENDER_EXTERNAL_URL,
    process.env.VERCEL_URL
      ? process.env.VERCEL_URL.startsWith("http")
        ? process.env.VERCEL_URL
        : `https://${process.env.VERCEL_URL}`
      : undefined,
    process.env.AUTH_URL,
  ];

  for (const raw of candidates) {
    const trimmed = raw?.trim();
    if (!trimmed) continue;
    try {
      const parsed = new URL(trimmed);
      return parsed.origin;
    } catch {
      // Try next URL candidate safely
    }
  }

  return "http://localhost:3000";
}

export const siteConfig = {
  name: "EduPulse LMS",
  shortName: "EduPulse",
  description:
    "A modern Learning Management System for structured courses, digital notes, video lectures, e-books, and online test series.",
  contactEmail: "support@edupulse-lms.local",
  contactPhone: "+1 (555) 234-5678",
};

export interface NavItem {
  title: string;
  href: string;
  icon: string;
  group?: string;
}

export const teacherNavItems: NavItem[] = [
  { title: "Overview", href: "/teacher/dashboard", icon: "LayoutDashboard", group: "General" },
  { title: "Announcements", href: "/teacher/notifications", icon: "Bell", group: "General" },
  { title: "Articles & News", href: "/teacher/blog", icon: "Newspaper", group: "General" },
  { title: "Students", href: "/teacher/students", icon: "Users", group: "Academics" },
  { title: "Classes", href: "/teacher/classes", icon: "GraduationCap", group: "Academics" },
  { title: "Subjects", href: "/teacher/subjects", icon: "BookOpen", group: "Academics" },
  { title: "Chapters", href: "/teacher/chapters", icon: "Layers", group: "Academics" },
  { title: "Notes", href: "/teacher/notes", icon: "FileText", group: "Content Library" },
  { title: "Video Lectures", href: "/teacher/videos", icon: "PlayCircle", group: "Content Library" },
  { title: "Books", href: "/teacher/books", icon: "Library", group: "Content Library" },
  { title: "Question Bank", href: "/teacher/questions", icon: "HelpCircle", group: "Assessments" },
  { title: "Test Series", href: "/teacher/tests", icon: "ClipboardCheck", group: "Assessments" },
  { title: "Live Quiz Host", href: "/teacher/live-quiz", icon: "Radio", group: "Assessments" },
  { title: "AI Content Studio", href: "/teacher/ai-studio", icon: "Wand2", group: "AI Studio" },
  { title: "AI Teacher Tutor", href: "/teacher/ai-tutor", icon: "Bot", group: "AI Studio" },
  { title: "Results & Analytics", href: "/teacher/results", icon: "BarChart3", group: "Assessments" },
  { title: "Analytics 2.0", href: "/teacher/analytics", icon: "Activity", group: "Assessments" },
  { title: "Profile & Settings", href: "/teacher/settings", icon: "Settings", group: "Account" },
];

export const studentNavItems: NavItem[] = [
  { title: "Overview", href: "/student/dashboard", icon: "LayoutDashboard", group: "General" },
  { title: "Notifications", href: "/student/notifications", icon: "Bell", group: "General" },
  { title: "My Classes", href: "/student/classes", icon: "GraduationCap", group: "Academics" },
  { title: "My Subjects", href: "/student/subjects", icon: "BookOpen", group: "Academics" },
  { title: "Notes", href: "/student/notes", icon: "FileText", group: "Study Materials" },
  { title: "Video Lectures", href: "/student/videos", icon: "PlayCircle", group: "Study Materials" },
  { title: "Books", href: "/student/books", icon: "Library", group: "Study Materials" },
  { title: "Saved Bookmarks", href: "/student/bookmarks", icon: "Bookmark", group: "Study Materials" },
  { title: "AI Tutor", href: "/student/ai-tutor", icon: "Bot", group: "Study Materials" },
  { title: "Flashcards", href: "/student/flashcards", icon: "Brain", group: "Study Materials" },
  { title: "AI Study Planner", href: "/student/study-planner", icon: "CalendarDays", group: "Study Materials" },
  { title: "Practice Lab", href: "/student/practice", icon: "Sparkles", group: "Assessments" },
  { title: "Test Series", href: "/student/tests", icon: "ClipboardCheck", group: "Assessments" },
  { title: "Live Quiz Arena", href: "/student/live-quiz", icon: "Radio", group: "Assessments" },
  { title: "My Results", href: "/student/results", icon: "BarChart3", group: "Assessments" },
  { title: "Learning Progress", href: "/student/progress", icon: "TrendingUp", group: "Assessments" },
  { title: "Profile & Settings", href: "/student/profile", icon: "User", group: "Account" },
];
