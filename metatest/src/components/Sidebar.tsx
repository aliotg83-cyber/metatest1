"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  Users,
  BarChart2,
  Settings,
  LogOut,
  GraduationCap,
  Bell,
  Trophy,
  Calendar,
  FileText,
  MessageSquare,
  School,
  UserCheck,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  role: "student" | "teacher" | "counselor" | "admin";
  userName: string;
  userRole: string;
  avatarInitials: string;
}

const navItems: Record<string, NavItem[]> = {
  student: [
    { href: "/student/dashboard", label: "داشبورد", icon: <LayoutDashboard size={18} /> },
    { href: "/student/exams", label: "آزمون‌ها", icon: <ClipboardList size={18} /> },
    { href: "/student/study", label: "ثبت مطالعه", icon: <BookOpen size={18} /> },
    { href: "/student/homework", label: "تکالیف", icon: <FileText size={18} /> },
    { href: "/student/rankings", label: "رتبه‌بندی", icon: <Trophy size={18} /> },
    { href: "/student/schedule", label: "برنامه درسی", icon: <Calendar size={18} /> },
    { href: "/student/reports", label: "گزارش‌ها", icon: <BarChart2 size={18} /> },
    { href: "/student/messages", label: "پیام‌ها", icon: <MessageSquare size={18} /> },
  ],
  teacher: [
    { href: "/teacher/dashboard", label: "داشبورد", icon: <LayoutDashboard size={18} /> },
    { href: "/teacher/classes", label: "کلاس‌ها", icon: <GraduationCap size={18} /> },
    { href: "/teacher/exams", label: "آزمون‌ها", icon: <ClipboardList size={18} /> },
    { href: "/teacher/homework", label: "تکالیف", icon: <FileText size={18} /> },
    { href: "/teacher/students", label: "دانش‌آموزان", icon: <Users size={18} /> },
    { href: "/teacher/reports", label: "گزارش‌ها", icon: <BarChart2 size={18} /> },
    { href: "/teacher/messages", label: "پیام‌ها", icon: <MessageSquare size={18} /> },
  ],
  counselor: [
    { href: "/counselor/dashboard", label: "داشبورد", icon: <LayoutDashboard size={18} /> },
    { href: "/counselor/students", label: "دانش‌آموزان", icon: <Users size={18} /> },
    { href: "/counselor/appointments", label: "جلسات مشاوره", icon: <Calendar size={18} /> },
    { href: "/counselor/study-plans", label: "برنامه مطالعاتی", icon: <BookOpen size={18} /> },
    { href: "/counselor/reports", label: "گزارش‌ها", icon: <BarChart2 size={18} /> },
    { href: "/counselor/messages", label: "پیام‌ها", icon: <MessageSquare size={18} /> },
  ],
  admin: [
    { href: "/admin/dashboard", label: "داشبورد", icon: <LayoutDashboard size={18} /> },
    { href: "/admin/students", label: "دانش‌آموزان", icon: <Users size={18} /> },
    { href: "/admin/teachers", label: "معلمان", icon: <UserCheck size={18} /> },
    { href: "/admin/classes", label: "کلاس‌ها", icon: <GraduationCap size={18} /> },
    { href: "/admin/exams", label: "آزمون‌ها", icon: <ClipboardList size={18} /> },
    { href: "/admin/reports", label: "گزارش‌ها", icon: <BarChart2 size={18} /> },
    { href: "/admin/settings", label: "تنظیمات مدرسه", icon: <School size={18} /> },
  ],
};

export default function Sidebar({ role, userName, userRole, avatarInitials }: SidebarProps) {
  const pathname = usePathname();
  const items = navItems[role] || [];

  return (
    <aside className="fixed right-0 top-0 h-full w-60 bg-[#111111] flex flex-col z-40">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
        <div className="w-9 h-9 bg-[#F5C400] rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-[#111111] font-bold text-sm">MT</span>
        </div>
        <div>
          <div className="text-white font-bold text-base leading-none">MetaTest</div>
          <div className="text-white/40 text-xs mt-0.5">پلتفرم کنکور</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {items.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={clsx(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                    isActive
                      ? "bg-[#F5C400] text-[#111111]"
                      : "text-white/60 hover:text-white hover:bg-white/8"
                  )}
                >
                  <span className={isActive ? "text-[#111111]" : "text-white/50"}>
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Notifications quick */}
      <div className="px-3 pb-2">
        <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/8 transition-all">
          <Bell size={18} className="text-white/50" />
          اعلان‌ها
          <span className="mr-auto bg-[#F5C400] text-[#111111] text-xs font-bold px-1.5 py-0.5 rounded-full">
            3
          </span>
        </button>
        <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/8 transition-all">
          <Settings size={18} className="text-white/50" />
          تنظیمات
        </button>
      </div>

      {/* User */}
      <div className="border-t border-white/10 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#F5C400] flex items-center justify-center flex-shrink-0">
            <span className="text-[#111111] font-bold text-sm">{avatarInitials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm font-medium truncate">{userName}</div>
            <div className="text-white/40 text-xs">{userRole}</div>
          </div>
          <button className="text-white/40 hover:text-white/80 transition-colors">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
