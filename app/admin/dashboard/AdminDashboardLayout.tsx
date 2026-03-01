"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Home,
  MapPin,
  Info,
  Users,
  FileText,
  MessageSquare,
  HelpCircle,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/cn";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Properties", href: "/admin/dashboard/properties", icon: Home },
  { label: "Areas", href: "/admin/dashboard/areas", icon: MapPin },
  { label: "Blog", href: "/admin/dashboard/blog", icon: FileText },
  { label: "Testimonials", href: "/admin/dashboard/testimonials", icon: MessageSquare },
  { label: "FAQ", href: "/admin/dashboard/faq", icon: HelpCircle },
  { label: "About", href: "/admin/dashboard/about", icon: Info },
  { label: "Partners", href: "/admin/dashboard/partners", icon: Users },
  { label: "Settings", href: "/admin/dashboard/settings", icon: Settings },
];

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex bg-[#0A1628]">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-white/10 flex flex-col bg-[#0A1628]/95 backdrop-blur">
        <div className="p-6 border-b border-white/10">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#3B82F6]/20 flex items-center justify-center">
              <span className="text-sm font-bold text-[#3B82F6]">VII</span>
            </div>
            <span className="font-semibold text-white">Vii Estates</span>
          </Link>
          <p className="text-xs text-white/40 mt-1">Admin</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[#3B82F6]/20 text-[#3B82F6]"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {item.label}
                {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/10">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-white/50 hover:bg-white/5 hover:text-white transition-colors"
          >
            <Home className="w-5 h-5" />
            View site
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-white/50 hover:bg-red-500/10 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Log out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 shrink-0 border-b border-white/10 flex items-center justify-between px-6 py-2 bg-[#0A1628]/80 backdrop-blur">
          <h1 className="text-lg font-semibold text-white">Dashboard</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-white/50">Admin</span>
            <div className="w-8 h-8 rounded-full bg-[#3B82F6]/20 flex items-center justify-center">
              <span className="text-xs font-semibold text-[#3B82F6]">A</span>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
