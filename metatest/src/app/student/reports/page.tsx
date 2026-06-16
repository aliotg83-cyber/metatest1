import DashboardLayout from "@/components/DashboardLayout";
import { Construction } from "lucide-react";

export default function Page() {
  return (
    <DashboardLayout role="student" userName="علی رضایی" userRole="دانش‌آموز — پایه دوازدهم ریاضی" avatarInitials="ع" pageTitle="به زودی..." >
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <Construction size={48} className="text-[#F5C400] mb-4" />
        <h2 className="text-xl font-bold text-[#111111] mb-2">این بخش در حال توسعه است</h2>
        <p className="text-gray-500">در نسخه بعدی MetaTest در دسترس خواهد بود.</p>
      </div>
    </DashboardLayout>
  );
}
