import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: "student" | "teacher" | "counselor" | "admin";
  userName: string;
  userRole: string;
  avatarInitials: string;
  pageTitle: string;
  pageSubtitle?: string;
}

export default function DashboardLayout({
  children,
  role,
  userName,
  userRole,
  avatarInitials,
  pageTitle,
  pageSubtitle,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        role={role}
        userName={userName}
        userRole={userRole}
        avatarInitials={avatarInitials}
      />
      <div className="flex-1 mr-60 flex flex-col min-h-screen">
        <Topbar
          title={pageTitle}
          subtitle={pageSubtitle}
          userName={userName}
          userRole={userRole}
        />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
