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
}

export const teacherNavItems: NavItem[] = [
  { title: "Overview", href: "/teacher/dashboard", icon: "LayoutDashboard" },
  { title: "Students", href: "/teacher/students", icon: "Users" },
  { title: "Classes", href: "/teacher/classes", icon: "GraduationCap" },
  { title: "Subjects", href: "/teacher/subjects", icon: "BookOpen" },
  { title: "Chapters", href: "/teacher/chapters", icon: "Layers" },
  { title: "Notes", href: "/teacher/notes", icon: "FileText" },
  { title: "Video Lectures", href: "/teacher/videos", icon: "PlayCircle" },
  { title: "Books", href: "/teacher/books", icon: "Library" },
  { title: "Question Bank", href: "/teacher/questions", icon: "HelpCircle" },
  { title: "Test Series", href: "/teacher/tests", icon: "ClipboardCheck" },
  { title: "Results & Analytics", href: "/teacher/results", icon: "BarChart3" },
  { title: "Settings", href: "/teacher/settings", icon: "Settings" },
];

export const studentNavItems: NavItem[] = [
  { title: "Overview", href: "/student/dashboard", icon: "LayoutDashboard" },
  { title: "My Classes", href: "/student/classes", icon: "GraduationCap" },
  { title: "Notes", href: "/student/notes", icon: "FileText" },
  { title: "Video Lectures", href: "/student/videos", icon: "PlayCircle" },
  { title: "Books", href: "/student/books", icon: "Library" },
  { title: "Test Series", href: "/student/tests", icon: "ClipboardCheck" },
  { title: "My Results", href: "/student/results", icon: "BarChart3" },
  { title: "Profile & Settings", href: "/student/profile", icon: "User" },
];
