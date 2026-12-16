import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  FileText,
  Navigation,
  CalendarCheck,
  Building2,
  UtensilsCrossed,
  MessageSquare,
  Briefcase,
  Layers,
  Clock,
  Image as ImageIcon,
  Quote,
  HelpCircle,
  Search,
  Users,
  Settings,
} from "lucide-react";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface AdminNavSection {
  title?: string;
  items: AdminNavItem[];
}

export const ADMIN_NAV_SECTIONS: AdminNavSection[] = [
  {
    items: [
      { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    ],
  },
  {
    title: "Website CMS",
    items: [
      { label: "Pages & Sections", href: "/admin/pages", icon: FileText },
      { label: "Navigation Menus", href: "/admin/navigation", icon: Navigation },
    ],
  },
  {
    title: "Inquiries & Bookings",
    items: [
      { label: "Table Bookings", href: "/admin/bookings", icon: CalendarCheck },
      { label: "Franchise Inquiries", href: "/admin/inquiries?tab=franchise", icon: Briefcase },
      { label: "Catering Inquiries", href: "/admin/inquiries?tab=catering", icon: UtensilsCrossed },
      { label: "Contact Messages", href: "/admin/inquiries?tab=contact", icon: MessageSquare },
    ],
  },
  {
    title: "Brands & Portfolio",
    items: [
      { label: "Corporate Overview", href: "/admin/corporate-overview", icon: Building2 },
      { label: "Portfolio Brands", href: "/admin/brands", icon: Layers },
      { label: "Signature Dishes", href: "/admin/dishes", icon: UtensilsCrossed },
      { label: "Opening Hours", href: "/admin/hours", icon: Clock },
    ],
  },
  {
    title: "Content & Media",
    items: [
      { label: "Media Library", href: "/admin/media", icon: ImageIcon },
      { label: "Testimonials", href: "/admin/testimonials", icon: Quote },
      { label: "FAQs", href: "/admin/faqs", icon: HelpCircle },
    ],
  },
  {
    title: "SEO & Marketing",
    items: [
      { label: "SEO Settings", href: "/admin/seo", icon: Search },
    ],
  },
  {
    title: "Access Control",
    items: [
      { label: "Users & Staff", href: "/admin/users", icon: Users },
    ],
  },
  {
    title: "System",
    items: [
      { label: "System Settings", href: "/admin/settings", icon: Settings },
    ],
  },
];
