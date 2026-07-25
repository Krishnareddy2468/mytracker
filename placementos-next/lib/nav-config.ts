import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  Flame,
  Route,
  LayoutGrid,
  FileCode2,
  Database,
  MessagesSquare,
  Terminal,
  Webhook,
  Bot,
  ListChecks,
  FolderGit2,
  Wrench,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "Today",
    items: [
      { href: "/", label: "Daily Plan", icon: CalendarCheck },
      { href: "/streaks", label: "Streaks", icon: Flame },
    ],
  },
  {
    label: "Plan",
    items: [
      { href: "/roadmap", label: "Roadmap", icon: Route },
      { href: "/grid", label: "Day Grid", icon: LayoutGrid },
    ],
  },
  {
    label: "Learn",
    items: [
      { href: "/python", label: "Python Mastery", icon: FileCode2 },
      { href: "/core", label: "Core + SQL", icon: Database },
      { href: "/tech-qa", label: "Tech Q&A", icon: MessagesSquare },
      { href: "/linux", label: "Linux / Shell", icon: Terminal },
      { href: "/api-design", label: "API Design", icon: Webhook },
      { href: "/ai", label: "AI Engineer", icon: Bot },
    ],
  },
  {
    label: "Practice",
    items: [
      { href: "/problems", label: "Problem Bank", icon: ListChecks },
      { href: "/projects", label: "Projects", icon: FolderGit2 },
      { href: "/toolkit", label: "Toolkit", icon: Wrench },
    ],
  },
];

export const ALL_NAV_ITEMS: NavItem[] = NAV_SECTIONS.flatMap((section) => section.items);
