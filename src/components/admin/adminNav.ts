import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Briefcase,
  CalendarCheck,
  Clock,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Quote,
  Search,
  Settings,
  Users,
  UtensilsCrossed,
} from "lucide-react";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  requiredPermissions?: string[];
}

export interface AdminNavSection {
  title?: string;
  items: AdminNavItem[];
}

export const ADMIN_NAV_SECTIONS: AdminNavSection[] = [
  {
    items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard }],
  },
  {
    title: "Website CMS",
    items: [
      { label: "Pages & Sections", href: "/admin/pages", icon: FileText, requiredPermissions: ["pages.view"] },
    ],
  },
  {
    title: "Inquiries & Bookings",
    items: [
      { label: "Table Bookings", href: "/admin/bookings", icon: CalendarCheck, requiredPermissions: ["messages.view"] },
      { label: "Franchise Inquiries", href: "/admin/inquiries?tab=franchise", icon: Briefcase, requiredPermissions: ["messages.view"] },
      { label: "Catering Inquiries", href: "/admin/inquiries?tab=catering", icon: UtensilsCrossed, requiredPermissions: ["messages.view"] },
      { label: "Contact Messages", href: "/admin/inquiries?tab=contact", icon: MessageSquare, requiredPermissions: ["messages.view"] },
    ],
  },
  {
    title: "Brands & Portfolio",
    items: [
      { label: "Portfolio Brands", href: "/admin/brands", icon: Layers, requiredPermissions: ["menu.view"] },
      { label: "Opening Hours", href: "/admin/hours", icon: Clock, requiredPermissions: ["pages.view"] },
    ],
  },
  {
    title: "Content & Media",
    items: [
      { label: "Media Library", href: "/admin/media", icon: ImageIcon, requiredPermissions: ["media.view"] },
      { label: "Testimonials", href: "/admin/testimonials", icon: Quote, requiredPermissions: ["pages.view"] },
      { label: "FAQs", href: "/admin/faqs", icon: HelpCircle, requiredPermissions: ["pages.view"] },
    ],
  },
  {
    title: "SEO & Marketing",
    items: [
      { label: "SEO Settings", href: "/admin/seo", icon: Search, requiredPermissions: ["seo.view"] },
    ],
  },
  {
    title: "Access Control",
    items: [
      { label: "Users & Staff", href: "/admin/users", icon: Users, requiredPermissions: ["users.view", "users.create"] },
    ],
  },
  {
    title: "System",
    items: [
      { label: "Activity Logs", href: "/admin/activity-logs", icon: Activity, requiredPermissions: ["settings.view"] },
      { label: "System Settings", href: "/admin/settings", icon: Settings, requiredPermissions: ["settings.view"] },
    ],
  },
];
