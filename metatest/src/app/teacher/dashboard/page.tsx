"use client";

import DashboardLayout from "@/components/DashboardLayout";
import StatCard from "@/components/StatCard";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell,
} from "recharts";
import { Users, ClipboardList, FileText, TrendingUp, CheckCircle, AlertCircle, Clock } from "lucide-react";

const classPerformance = [
  { class: "۱۲ ریاضی الف", avg: 68, students: 28, submitted: 92 },
  { class: "۱۲ ریاضی ب", avg: 61, students: 25, submitted: 84 },
  { class: "۱۱ ریاضی", avg: 55, students: 30, submitted: 77 },
];

const examScoreDistribution = [
  { range: "۰–۳۰", count: 2 },
  { range: "۳۰–۵۰", count: 5 },
  { range: "۵۰–۶۵", count: 12 },
  { range: "۶۵–۸۰", count: 18 },
  { range: "۸۰–۱۰۰", count: 8 },
];

const weeklySubmissions = [
  { week: "هفته ۱", submitted: 42, total: 55 },
  { week: "هفته ۲", submitted: 48, total: 55 },
  { week: "هفته ۳", submitted: 51, total: 55 },
  { week: "هفته ۴", submitted: 50, total: 55 },
];

const recentHomeworks = [
  { title: "تکلیف فصل ۳ ریاضی", class: "۱۲ ریاضی الف", deadline: "فردا", submitted: 24, total: 28, status: "urgent" },
  { title: "مسائل مشتق‌گیری", class: "۱۲ ریاضی ب", deadline: "۳ روز دیگر", submitted: 20, total: 25, status: "ok" },
  { title: "تکلیف ماتریس", class: "۱۱ ریاضی", deadline: "۵ روز دیگر", submitted: 15, total: 30, status: "ok" },
];

const topStudents = [
  { name: "علی رضایی", avg: 86, streak: 14, rank: 1 },
  { name: "فاطمه محمدی", avg: 83, streak: 10, rank: 2 },
  { name: "محمد احمدی", avg: 81, streak: 7, rank: 3 },
  { name: "زهرا کریمی", avg: 79, streak: 12, rank: 4 },
  { name: "امیر حسین نجفی", avg: 77, streak: 5, rank: 5 },
];

const COLORS = ["#F5C400", "#3B82F6", "#10B981", "#8B5CF6", "#F97316"];

export default function TeacherDashboard() {
  return (
    <DashboardLayout
      role="teacher"
      userName="استاد احمدی"
      userRole="معلم ریاضی | دبیرستان شهید بهشتی"
      avatarInitials="ا"
      pageTitle="داشبورد معلم"
      pageSubtitle="سال تحصیلی ۱۴۰۳–۱۴۰۴"
    >
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="کل دانش‌آموزان"
          value="۸۳"
          subtitle="در ۳ کلاس"
          icon={<Users size={20} />}
        />
        <StatCard
          title="آزمون‌های فعال"
          value="۴"
          subtitle="این ماه"
          icon={<ClipboardList size={20} />}
          trend={{ value: "۱ آزمون", positive: true }}
        />
        <StatCard
          title="میانگین درصد"
          value="۶۲٪"
          subtitle="همه کلاس‌ها"
          icon={<TrendingUp size={20} />}
          trend={{ value: "۳٪", positive: true }}
        />
        <StatCard
          title="تکالیف تحویل‌نشده"
          value="۱۳"
          subtitle="نیاز به پیگیری"
          icon={<AlertCircle size={20} />}
          accent
        />
      </div>

      {/* Class cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {classPerformance.map((cls) => (
          <div key={cls.class} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-[#111111] text-sm">{cls.class}</h3>
                <p className="text-gray-400 text-xs mt-0.5">{cls.students} دانش‌آموز</p>
              </div>
              <span className="text-xs bg-[#F5C400]/15 text-[#111111] font-bold px-2 py-1 rounded-lg">
                میانگین: {cls.avg}٪
              </span>
            </div>
            <div className="mb-2">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>نرخ تحویل تکلیف</span>
                <span>{cls.submitted}٪</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${cls.submitted}%`,
                    backgroundColor: cls.submitted >= 85 ? "#10B981" : "#F97316",
                  }}
                />
              </div>
            </div>
            <button className="w-full mt-3 text-xs text-[#111111] border border-gray-200 hover:border-[#F5C400] hover:bg-[#F5C400]/5 rounded-lg py-1.5 transition-colors font-medium">
              مشاهده کلاس
            </button>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* Exam score distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-[#111111] mb-4">توزیع نمرات آخرین آزمون</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={examScoreDistribution} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="range" tick={{ fontSize: 11, fontFamily: "Vazirmatn" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(v) => [`${v} نفر`, "تعداد"]}
                contentStyle={{ fontFamily: "Vazirmatn", borderRadius: 8 }}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {examScoreDistribution.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Submission trend */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-[#111111] mb-4">روند تحویل تکالیف ماهانه</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklySubmissions}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 11, fontFamily: "Vazirmatn" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontFamily: "Vazirmatn", borderRadius: 8 }} />
              <Line type="monotone" dataKey="submitted" name="تحویل‌داده" stroke="#F5C400" strokeWidth={3} dot={{ r: 5, fill: "#F5C400" }} />
              <Line type="monotone" dataKey="total" name="کل" stroke="#e5e5e5" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Pending homeworks */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#111111]">تکالیف جاری</h3>
            <button className="text-xs text-[#111111] underline underline-offset-2">مشاهده همه</button>
          </div>
          <div className="space-y-3">
            {recentHomeworks.map((hw, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div
                  className={`w-2 h-2 rounded-full flex-shrink-0 ${hw.status === "urgent" ? "bg-red-400" : "bg-green-400"}`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#111111] truncate">{hw.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{hw.class} | موعد: {hw.deadline}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-bold text-[#111111]">{hw.submitted}/{hw.total}</p>
                  <p className="text-xs text-gray-400">تحویل</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top students */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#111111]">برترین دانش‌آموزان</h3>
            <span className="text-xs text-gray-400">این ماه</span>
          </div>
          <div className="space-y-3">
            {topStudents.map((s) => (
              <div key={s.name} className="flex items-center gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                    s.rank === 1 ? "bg-[#F5C400] text-[#111111]" :
                    s.rank === 2 ? "bg-gray-200 text-gray-700" :
                    s.rank === 3 ? "bg-orange-100 text-orange-700" :
                    "bg-gray-100 text-gray-500"
                  }`}
                >
                  {s.rank}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#111111]">{s.name}</p>
                  <p className="text-xs text-gray-400">استریک: {s.streak} روز</p>
                </div>
                <div className="text-left">
                  <span className="text-sm font-bold text-[#111111]">{s.avg}٪</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
