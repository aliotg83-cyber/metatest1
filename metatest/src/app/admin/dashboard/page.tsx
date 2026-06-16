"use client";

import DashboardLayout from "@/components/DashboardLayout";
import StatCard from "@/components/StatCard";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from "recharts";
import { Users, GraduationCap, ClipboardList, TrendingUp, UserCheck, School, BookOpen, Award } from "lucide-react";

const gradePerformance = [
  { grade: "پایه دهم", avg: 58, students: 120, classes: 4 },
  { grade: "پایه یازدهم", avg: 62, students: 110, classes: 4 },
  { grade: "پایه دوازدهم", avg: 69, students: 90, classes: 3 },
];

const monthlyActivity = [
  { month: "مهر", studyHours: 8500, exams: 24 },
  { month: "آبان", studyHours: 9200, exams: 31 },
  { month: "آذر", studyHours: 10100, exams: 28 },
  { month: "دی", studyHours: 11400, exams: 35 },
  { month: "بهمن", studyHours: 13200, exams: 42 },
  { month: "اسفند", studyHours: 14500, exams: 38 },
];

const subjectAvgData = [
  { subject: "ریاضی", avg: 63, color: "#F5C400" },
  { subject: "فیزیک", avg: 57, color: "#3B82F6" },
  { subject: "شیمی", avg: 60, color: "#10B981" },
  { subject: "زیست", avg: 68, color: "#8B5CF6" },
  { subject: "عربی", avg: 52, color: "#F97316" },
  { subject: "ادبیات", avg: 71, color: "#EC4899" },
];

const trackDistribution = [
  { name: "ریاضی", value: 195, color: "#F5C400" },
  { name: "تجربی", value: 125, color: "#111111" },
];

const topTeachers = [
  { name: "استاد احمدی", subject: "ریاضی", avgScore: 68, classes: 3 },
  { name: "استاد محمودی", subject: "فیزیک", avgScore: 65, classes: 2 },
  { name: "خانم کریمی", subject: "شیمی", avgScore: 63, classes: 3 },
  { name: "استاد رضایی", subject: "زیست", avgScore: 70, classes: 2 },
];

const recentExams = [
  { title: "آزمون شبیه‌سازی کنکور — اردیبهشت", date: "۱۰ اردیبهشت", participants: 316, avg: "۶۴٪" },
  { title: "آزمون هفتگی ریاضی — هفته ۳", date: "۵ اردیبهشت", participants: 85, avg: "۶۱٪" },
  { title: "آزمون فیزیک فصل ۵", date: "۱ اردیبهشت", participants: 72, avg: "۵۷٪" },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout
      role="admin"
      userName="آقای مدیری"
      userRole="مدیر مدرسه | دبیرستان شهید بهشتی"
      avatarInitials="م"
      pageTitle="داشبورد مدیریت مدرسه"
      pageSubtitle="دبیرستان شهید بهشتی | سال تحصیلی ۱۴۰۳–۱۴۰۴"
    >
      {/* School info banner */}
      <div className="bg-[#111111] rounded-2xl p-5 mb-6 flex flex-wrap items-center gap-6">
        <div className="w-12 h-12 bg-[#F5C400] rounded-xl flex items-center justify-center flex-shrink-0">
          <School size={24} className="text-[#111111]" />
        </div>
        <div>
          <h2 className="text-white font-bold text-lg">دبیرستان شهید بهشتی</h2>
          <p className="text-white/50 text-sm">تهران، منطقه ۵ | کد مدرسه: ۱۲۳۴۵</p>
        </div>
        <div className="flex gap-6 mr-auto">
          {[
            { l: "رشته ریاضی", v: "فعال" },
            { l: "رشته تجربی", v: "فعال" },
            { l: "سال تحصیلی", v: "۱۴۰۳–۱۴۰۴" },
          ].map((item) => (
            <div key={item.l} className="text-center">
              <div className="text-[#F5C400] font-bold text-sm">{item.v}</div>
              <div className="text-white/40 text-xs mt-0.5">{item.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="کل دانش‌آموزان"
          value="۳۲۰"
          subtitle="در ۱۱ کلاس"
          icon={<Users size={20} />}
          trend={{ value: "۱۵ نفر", positive: true }}
        />
        <StatCard
          title="معلمان فعال"
          value="۱۸"
          subtitle="در ۸ درس"
          icon={<UserCheck size={20} />}
        />
        <StatCard
          title="آزمون برگزارشده"
          value="۱۹۸"
          subtitle="این سال تحصیلی"
          icon={<ClipboardList size={20} />}
          trend={{ value: "۴۲ این ماه", positive: true }}
        />
        <StatCard
          title="میانگین درصد کل"
          value="۶۳٪"
          subtitle="همه پایه‌ها"
          icon={<TrendingUp size={20} />}
          accent
        />
      </div>

      {/* Grade cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {gradePerformance.map((g) => (
          <div key={g.grade} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-[#111111] text-sm">{g.grade}</h3>
              <span className="text-[#F5C400] font-black text-xl">{g.avg}٪</span>
            </div>
            <div className="flex gap-4 text-xs text-gray-500 mb-3">
              <span>{g.students} دانش‌آموز</span>
              <span>{g.classes} کلاس</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full">
              <div
                className="h-full bg-[#F5C400] rounded-full"
                style={{ width: `${g.avg}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Activity trend */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-[#111111] mb-4">فعالیت کل مدرسه — ساعت مطالعه ماهانه</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyActivity} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fontFamily: "Vazirmatn" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontFamily: "Vazirmatn", borderRadius: 8 }} />
              <Bar dataKey="studyHours" name="ساعت مطالعه" fill="#F5C400" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Track distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-[#111111] mb-4">توزیع رشته‌ها</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={trackDistribution}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={4}
                dataKey="value"
              >
                {trackDistribution.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ fontFamily: "Vazirmatn", borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2 mt-2">
            {trackDistribution.map((t) => (
              <div key={t.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: t.color }} />
                  <span className="text-gray-600">{t.name}</span>
                </div>
                <span className="font-bold text-[#111111]">{t.value} نفر</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subject performance */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
        <h3 className="font-bold text-[#111111] mb-4">میانگین عملکرد دروس — کل مدرسه</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {subjectAvgData.map((s) => (
            <div key={s.subject} className="text-center">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-2 text-2xl font-black text-white"
                style={{ backgroundColor: s.color }}
              >
                {s.avg}
              </div>
              <p className="text-xs text-gray-500">{s.subject}</p>
              <p className="text-xs text-gray-400 mt-0.5">٪ میانگین</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top teachers */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#111111]">برترین معلمان</h3>
            <span className="text-xs text-gray-400">بر اساس میانگین نمره کلاس</span>
          </div>
          <div className="space-y-3">
            {topTeachers.map((t, i) => (
              <div key={t.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${i === 0 ? "bg-[#F5C400] text-[#111111]" : "bg-gray-100 text-gray-600"}`}>
                  {i + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#111111]">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.subject} | {t.classes} کلاس</p>
                </div>
                <span className="text-sm font-bold text-[#111111]">{t.avgScore}٪</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent exams */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#111111]">آخرین آزمون‌ها</h3>
            <button className="text-xs text-[#111111] underline">مشاهده همه</button>
          </div>
          <div className="space-y-3">
            {recentExams.map((exam, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                <div className="w-8 h-8 bg-[#111111] rounded-lg flex items-center justify-center flex-shrink-0">
                  <ClipboardList size={14} className="text-[#F5C400]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#111111] leading-snug">{exam.title}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-gray-400">{exam.date}</span>
                    <span className="text-xs text-gray-400">{exam.participants} شرکت‌کننده</span>
                    <span className="text-xs font-bold text-green-700 bg-green-50 px-1.5 py-0.5 rounded">{exam.avg}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
