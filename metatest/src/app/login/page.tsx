"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, BookOpen, Lock, User } from "lucide-react";

const DEMO_ACCOUNTS = [
  { label: "دانش‌آموز", role: "student", path: "/student/dashboard", phone: "09121234567", pass: "student123" },
  { label: "معلم", role: "teacher", path: "/teacher/dashboard", phone: "09129876543", pass: "teacher123" },
  { label: "مشاور", role: "counselor", path: "/counselor/dashboard", phone: "09125551234", pass: "counselor123" },
  { label: "مدیر مدرسه", role: "admin", path: "/admin/dashboard", phone: "09120001111", pass: "admin123" },
];

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      const account = DEMO_ACCOUNTS.find(
        (a) => a.phone === phone && a.pass === password
      );
      if (account) {
        router.push(account.path);
      } else {
        setError("شماره موبایل یا رمز عبور اشتباه است.");
        setLoading(false);
      }
    }, 800);
  };

  const quickLogin = (account: typeof DEMO_ACCOUNTS[0]) => {
    setPhone(account.phone);
    setPassword(account.pass);
    setError("");
    setLoading(true);
    setTimeout(() => router.push(account.path), 600);
  };

  return (
    <div className="min-h-screen bg-[#111111] flex" dir="rtl">
      {/* Left panel — branding */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-[#F5C400] p-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#111111] rounded-xl flex items-center justify-center">
            <span className="text-[#F5C400] font-bold text-sm">MT</span>
          </div>
          <span className="text-[#111111] font-bold text-xl">MetaTest</span>
        </div>

        <div>
          <h1 className="text-5xl font-black text-[#111111] leading-tight mb-6">
            مسیر کنکور
            <br />
            از اینجا شروع
            <br />
            می‌شود.
          </h1>
          <p className="text-[#111111]/70 text-lg leading-relaxed">
            پلتفرم هوشمند مدیریت مطالعه، آزمون و رشد تحصیلی برای دانش‌آموزان کنکور ایران
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { n: "۱۲,۰۰۰+", l: "دانش‌آموز" },
              { n: "۸۵٪", l: "نرخ قبولی" },
              { n: "۴۸۰+", l: "مدرسه" },
            ].map((s) => (
              <div key={s.l} className="bg-[#111111]/10 rounded-xl p-4 text-center">
                <div className="text-2xl font-black text-[#111111]">{s.n}</div>
                <div className="text-[#111111]/60 text-sm mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <BookOpen size={16} className="text-[#111111]/50" />
          <span className="text-[#111111]/50 text-sm">MetaTest © ۱۴۰۳</span>
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-10 h-10 bg-[#F5C400] rounded-xl flex items-center justify-center">
              <span className="text-[#111111] font-bold text-sm">MT</span>
            </div>
            <span className="text-white font-bold text-xl">MetaTest</span>
          </div>

          <h2 className="text-white text-2xl font-bold mb-2">ورود به حساب</h2>
          <p className="text-white/50 text-sm mb-8">
            با شماره موبایل و رمز عبور خود وارد شوید
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-white/70 text-sm block mb-2">شماره موبایل</label>
              <div className="relative">
                <User size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09xxxxxxxxx"
                  className="w-full bg-white/8 border border-white/15 rounded-xl px-4 pr-10 py-3 text-white placeholder-white/25 text-sm outline-none focus:border-[#F5C400] focus:bg-white/12 transition-all text-right"
                  dir="ltr"
                />
              </div>
            </div>

            <div>
              <label className="text-white/70 text-sm block mb-2">رمز عبور</label>
              <div className="relative">
                <Lock size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="رمز عبور"
                  className="w-full bg-white/8 border border-white/15 rounded-xl px-4 pr-10 py-3 text-white placeholder-white/25 text-sm outline-none focus:border-[#F5C400] focus:bg-white/12 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-500/15 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#F5C400] text-[#111111] font-bold py-3 rounded-xl hover:bg-[#D4A900] transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? "در حال ورود..." : "ورود"}
            </button>
          </form>

          {/* Quick demo login */}
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-white/10"></div>
              <span className="text-white/30 text-xs">ورود سریع دمو</span>
              <div className="flex-1 h-px bg-white/10"></div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.role}
                  onClick={() => quickLogin(acc)}
                  className="bg-white/6 hover:bg-[#F5C400]/15 border border-white/10 hover:border-[#F5C400]/40 text-white/70 hover:text-white text-sm py-2.5 px-3 rounded-lg transition-all font-medium"
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
