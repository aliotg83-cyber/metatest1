"use client";

import DashboardLayout from "@/components/DashboardLayout";
import StatCard from "@/components/StatCard";
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import { Users, Calendar, BookOpen, AlertCircle, CheckCircle, TrendingDown, TrendingUp, Clock } from "lucide-react";

const myStudents = [
  { name: "علی رضایی", grade: "۱۲ ریاضی", studyHours: 32.5, examAvg: 72, status: "خوب", streak: 7, alert: false },
  { name: "فاطمه محمدی", grade: "۱۲ ریاضی", studyHours: 28.0, examAvg: 65, status: "متوسط", streak: 10, alert: false },
  { name: "محمد احمدی", grade: "۱۱ تجربی", studyHours: 14.5, examAvg: 41, status: "نیاز به توجه", streak: 0, alert: true },
  { name: "زهرا کریمی", grade: "۱۲ ریاضی", studyHours: 38.0, examAvg: 80, status: "عالی", streak: 12, alert: false },
  { name: "امیر نجفی", grade: "۱۱ ریاضی", studyHours: 20.5, examAvg: 55, status: "متوسط", streak: 3, alert: false },
  { name: "مریم حسینی", grade: "۱۲ تجربی", studyHours: 10.0, examAvg: 38, status: "نیاز به توجه", streak: 0, alert: true },
];

const upcomingAppointments = [
  { student: "علی رضایی", time: "امروز، ۱۵:۰۰", type: "بررسی برنامه مطالعاتی", mode: "حضوری" },
  { student: "محمد احمدی", time: "فردا، ۱۰:۳۰", type: "جلسه انگیزشی", mode: "آنلاین" },
  { student: "مریم حسینی", time: "پس‌فردا، ۱۴:۰۰", type: "تحلیل عملکرد", mode: "حضوری" },
];

const radarData = [
  { subject: "ریاضی", A: 120, B: 80, fullMark: 150 },
  { subject: "فیزیک", A: 98, B: 130, fullMark: 150 },
  { subject: "شیمی", A: 86, B: 70, fullMark: 150 },
  { subject: "زیست", A: 99, B: 100, fullMark: 150 },
  { subject: "عربی", A: 85, B: 60, fullMark: 150 },
  { subject: "ادبیات", A: 110, B: 90, fullMark: 150 },
];

const weeklyStudyTrend = [
  { week: "هفته ۱", avg: 22 },
  { week: "هفته ۲", avg: 25 },
  { week: "هفته ۳", avg: 19 },
  { week: "هفته ۴", avg: 28 },
];

const statusColors: Record<string, string> = {
  "عالی": "bg-green-100 text-green-700",
  "خوب": "bg-blue-100 text-blue-700",
  "متوسط": "bg-yellow-100 text-yellow-800",
  "نیاز به توجه": "bg-red-100 text-red-700",
};

export default function CounselorDashboard() {
  return (
    <DashboardLayout
      role="counselor"
      userName="خانم صادقی"
      userRole="مشاور تحصیلی | دبیرستان شهید بهشتی"
      avatarInitials="ص"
      pageTitle="داشبورد مشاور"
      pageSubtitle="مدیریت ۶ دانش‌آموز | سال ۱۴۰۳–۱۴۰۴"
    >
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="دانش‌آموزان تحت نظر"
          value="۶"
          subtitle="۲ نفر نیاز به توجه"
          icon={<Users size={20} />}
        />
        <StatCard
          title="جلسات این هفته"
          value="۳"
          subtitle="۱ جلسه امروز"
          icon={<Calendar size={20} />}
        />
        <StatCard
          title="میانگین ساعت مطالعه"
          value="۲۴.۵"
          subtitle="ساعت در هفته"
          icon={<Clock size={20} />}
          trend={{ value: "۱۲٪", positive: true }}
        />
        <StatCard
          title="هشدارهای فعال"
          value="۲"
          subtitle="کاهش مطالعه"
          icon={<AlertCircle size={20} />}
          accent
        />
      </div>

      {/* Alert banner */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3">
        <AlertCircle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-red-800 font-bold text-sm">هشدار: ۲ دانش‌آموز نیاز به پیگیری فوری دارند</p>
          <p className="text-red-600 text-xs mt-0.5">
            محمد احمدی و مریم حسینی در ۲ هفته گذشته ساعت مطالعه کمتر از ۱۵ ساعت داشتند و درصد آزمون‌هایشان کاهش یافته است.
          </p>
        </div>
      </div>

      {/* Student list */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-[#111111]">لیست دانش‌آموزان</h3>
          <button className="text-xs bg-[#F5C400] text-[#111111] font-bold px-3 py-1.5 rounded-lg hover:bg-[#D4A900] transition-colors">
            + افزودن دانش‌آموز
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-right py-2 pb-3 text-gray-500 font-medium">نام</th>
                <th className="text-right py-2 pb-3 text-gray-500 font-medium">پایه</th>
                <th className="text-right py-2 pb-3 text-gray-500 font-medium">مطالعه این هفته</th>
                <th className="text-right py-2 pb-3 text-gray-500 font-medium">میانگین آزمون</th>
                <th className="text-right py-2 pb-3 text-gray-500 font-medium">استریک</th>
                <th className="text-right py-2 pb-3 text-gray-500 font-medium">وضعیت</th>
                <th className="py-2 pb-3"></th>
              </tr>
            </thead>
            <tbody>
              {myStudents.map((s) => (
                <tr key={s.name} className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${s.alert ? "bg-red-50/30" : ""}`}>
                  <td className="py-3 font-medium text-[#111111]">
                    <div className="flex items-center gap-2">
                      {s.alert && <span className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0"></span>}
                      {s.name}
                    </div>
                  </td>
                  <td className="py-3 text-gray-500">{s.grade}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-1.5">
                      {s.studyHours >= 25 ? (
                        <TrendingUp size={12} className="text-green-500" />
                      ) : (
                        <TrendingDown size={12} className="text-red-500" />
                      )}
                      <span className={s.studyHours < 15 ? "text-red-600 font-bold" : "text-[#111111]"}>
                        {s.studyHours} ساعت
                      </span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={`font-bold ${s.examAvg >= 60 ? "text-green-700" : "text-red-600"}`}>
                      {s.examAvg}٪
                    </span>
                  </td>
                  <td className="py-3 text-gray-500">{s.streak} روز 🔥</td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[s.status]}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <button className="text-xs text-[#111111] border border-gray-200 hover:border-[#F5C400] rounded-lg px-2 py-1 transition-colors">
                      مشاهده
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Appointments */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#111111]">جلسات پیش رو</h3>
            <button className="text-xs bg-[#111111] text-white px-3 py-1.5 rounded-lg hover:bg-gray-800 transition-colors">
              + جلسه جدید
            </button>
          </div>
          <div className="space-y-3">
            {upcomingAppointments.map((apt, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                <div className="w-8 h-8 bg-[#F5C400] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar size={14} className="text-[#111111]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-[#111111]">{apt.student}</p>
                  <p className="text-xs text-gray-500">{apt.type}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-400">{apt.time}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${apt.mode === "حضوری" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>
                      {apt.mode}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Group weekly study */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-bold text-[#111111] mb-4">میانگین مطالعه گروه (هفته‌ای)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyStudyTrend} barSize={40}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 11, fontFamily: "Vazirmatn" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} unit=" ساعت" />
              <Tooltip
                formatter={(v) => [`${v} ساعت`, "میانگین"]}
                contentStyle={{ fontFamily: "Vazirmatn", borderRadius: 8 }}
              />
              <Bar dataKey="avg" fill="#F5C400" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}
