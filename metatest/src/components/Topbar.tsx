"use client";

import { Bell, Search, ChevronDown } from "lucide-react";

interface TopbarProps {
  title: string;
  subtitle?: string;
  userName: string;
  userRole: string;
}

export default function Topbar({ title, subtitle, userName, userRole }: TopbarProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
      <div>
        <h1 className="text-lg font-bold text-[#111111]">{title}</h1>
        {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2 w-56">
          <Search size={16} className="text-gray-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="جستجو..."
            className="bg-transparent text-sm text-gray-600 outline-none w-full placeholder-gray-400 text-right"
          />
        </div>

        {/* Notifications */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors">
          <Bell size={18} className="text-gray-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#F5C400] rounded-full"></span>
        </button>

        {/* User menu */}
        <button className="flex items-center gap-2 hover:bg-gray-100 rounded-lg px-3 py-2 transition-colors">
          <div className="w-8 h-8 rounded-full bg-[#111111] flex items-center justify-center">
            <span className="text-[#F5C400] font-bold text-xs">
              {userName.charAt(0)}
            </span>
          </div>
          <div className="hidden md:block text-right">
            <div className="text-sm font-medium text-[#111111]">{userName}</div>
            <div className="text-xs text-gray-500">{userRole}</div>
          </div>
          <ChevronDown size={14} className="text-gray-400" />
        </button>
      </div>
    </header>
  );
}
