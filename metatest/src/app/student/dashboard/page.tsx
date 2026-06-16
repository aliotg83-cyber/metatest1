"use client";

import DashboardLayout from "@/components/DashboardLayout";
import StatCard from "@/components/StatCard";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, RadialBarChart, RadialBar, Cell, PieChart, Pie,
} from "recharts";
import { BookOpen, ClipboardList, FileText, Trophy, Flame, Star, TrendingUp, Clock } from "lucide-react";

const studyData = [
  { day: "شنبه", hours: 4.5 },
  { day: "یک‌شنبه", hours: 6.0 },
  { day: "دوشنبه", hours: 3.5 },
  { day: "سه‌شنبه", hours: 5.5 },
  { day: "چهارشنبه", hours: 7.0 },
  { day: "پنج‌شنبه", hours: 4.0 },
  { day: "جمعه", hours: 2.0 },
];

const subjectData = [
  { subject: "ریاضی", score: 72, color: "#F5C400" },
  { subject: "فیزیک", score: 58, color: "#3B82F6" },
  { subject: "شیمی", score: 65, color: "#10B981" },
  { subject: "زیست", score: 80, color: "#8B5CF6" },
  { subject: "عربی", score: 55, color: "#F97316" },
  { subject: "ادبیات", score: 78, color: "#EC4899" },
];

const monthlyProgress = [
  { month: "فروردین", score: 52 },
  { month: "اردیبهشت", score: 58 },
  { month: "خرداد", score: 61 },
  { month: "تیر", score: 65 },
  { month: "مرداد", score: 68 },
  { month: "شهریور", score: 71 },
];

const recentActivities = [
  { title: "آزمون شبیه‌سازی گاج — فصل ۳ ریاضی", type: "exam", result: "۶۵٪", time: "دیروز", color: "text-blue-600 bg-blue-50" },
  { title: "مطالعه فیزیک — حرکت شناسی", type: "study", result: "۲.۵ ساعت", time: "دیروز", color: "text-green-600 bg-green-50" },
  { title: "تکلیف شیمی تحویل داده شد", type: "homework", result: "تأیید شد", time: "۲ روز پیش", color: "text-purple-600 bg-purple-50" },
  { title: "آزمون هفتگی زیست", type: "exam", result: "۷۸٪", time: "۳ روز پیش", color: "text-orange-600 bg-orange-50" },
  { title: "جلسه مشاوره با استاد احمدی", type: "counselor", result: "انجام شد", time: "۴ روز پیش", color: "text-pink-600 bg-pink-50" },
];

const streakDays = [true, true, true, true, true, true, true, false, true, true, true, true, false, false];

export default function StudentDashboard() {
  return (
    <DashboardLayout
      role="student"
      userName="علی رضایی"
      userRole="دانش‌آموز — پایه دوازدهم ریاضی"
      avatarInitials="ع"
      pageTitle="داشبورد دانش‌آموز"
      pageSubtitle="سال تحصیلی ۱۴۰۳–۱۴۰۴ | دبیرستان شهید بهشتی"
    >
      {/* Welcome banner */}
      <div className="bg-[#111111] rounded-2xl p-5 mb-6 flex items-center justify-between">
        <div>
          <p className="text-[#F5C400] text-sm font-medium mb-1">سلام، علی 👋</p>
          <h2 className="text-white text-xl font-bold">امروز چه برنامه‌ای داری؟</h2>
          <p className="text-white/50 text-sm mt-1">هدف روزانه: ۶ ساعت مطالعه | تاکنون: ۳.۵ ساعت</p>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <div className="text-center">
            <div className="w-16 h-16 relative">
              <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#ffffff15" strokeWidth="3" />
                <circle
                  cx="18" cy="18" r="15.9" fill="none"
                  stroke="#F5C400" strokeWidth="3"
                  strokeDasharray="58 42"
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">۵۸٪</span>
            </div>
          </div>
          <div>
            <p className="text-white font-bold text-2xl">۳.۵<span className="text-sm font-normal text-white/50"> ساعت</span></p>
            <p className="text-white/50 text-xs">از ۶ ساعت هدف</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="مطالعه این هفته"
          value="۳۲.۵"
          subtitle="ساعت | هدف: ۳۵ ساعت"
          icon={<Clock size={20} />}
          trend={{ value: "۱۲٪", positive: true }}
        />
        <StatCard
          title="آزمون‌های این ماه"
          value="۱۲"
          subtitle="میانگین درصد: ۶۸.۴٪"
          icon={<ClipboardList size={20} />}
          trend={{ value: "۵٪", positive: true }}
        />
        <StatCard
          title="تکالیف در انتظار"
          value="۲"
          subtitle="موعد تحویل: فردا"
          icon={<FileText size={20} />}
        />
        <StatCard
          title="رتبه کلاسی"
          value="#۵"
          subtitle="از ۲۸ نفر"
          icon={<Trophy size={20} />}
          accent
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Weekly study hours */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#111111]">ساعت مطالعه این هفته</h3>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-lg">مجموع: ۳۲.۵ ساعت</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={studyData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fontFamily: "Vazirmatn" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(v) => [`${v} ساعت`, "مطالعه"]}
                contentStyle={{ fontFamily: "Vazirmatn", borderRadius: 8, border: "1px solid #e5e5e5" }}
              />
              <Bar dataKey="hours" fill="#F5C400" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Subject performance */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-[#111111] mb-4">عملکرد دروس</h3>
          <div className="space-y-3">
            {subjectData.map((s) => (
              <div key={s.subject}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{s.subject}</span>
                  <span className="font-bold text-[#111111]">{s.score}٪</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${s.score}%`, backgroundColor: s.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Monthly progress */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#111111]">روند پیشرفت درصد کنکور</h3>
            <div className="flex items-center gap-1.5 text-green-600 text-xs font-medium bg-green-50 px-2 py-1 rounded-lg">
              <TrendingUp size={12} />
              +۱۹ در ۶ ماه
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={monthlyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fontFamily: "Vazirmatn" }} axisLine={false} tickLine={false} />
              <YAxis domain={[40, 90]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(v) => [`${v}٪`, "درصد"]}
                contentStyle={{ fontFamily: "Vazirmatn", borderRadius: 8, border: "1px solid #e5e5e5" }}
              />
              <Line type="monotone" dataKey="score" stroke="#F5C400" strokeWidth={3} dot={{ fill: "#F5C400", r: 5 }} activeDot={{ r: 7 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Right column: streak + activity */}
        <div className="space-y-4">
          {/* Study streak */}
          <div className="bg-[#111111] rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Flame size={18} className="text-[#F5C400]" />
              <h3 className="font-bold text-white text-sm">استریک مطالعه</h3>
            </div>
            <div className="text-[#F5C400] text-3xl font-black mb-1">۷ روز</div>
            <p className="text-white/40 text-xs mb-3">بهترین: ۱۴ روز متوالی</p>
            <div className="flex gap-1 flex-wrap">
              {streakDays.map((active, i) => (
                <div
                  key={i}
                  className={`w-5 h-5 rounded-sm ${active ? "bg-[#F5C400]" : "bg-white/10"}`}
                />
              ))}
            </div>
          </div>

          {/* Recent activity */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-bold text-[#111111] mb-3 text-sm">فعالیت‌های اخیر</h3>
            <div className="space-y-3">
              {recentActivities.slice(0, 3).map((a, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className={`text-xs px-2 py-0.5 rounded-full mt-0.5 flex-shrink-0 font-medium ${a.color}`}>
                    {a.result}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#111111] font-medium leading-snug truncate">{a.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
