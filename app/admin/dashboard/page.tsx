import type { Metadata } from "next";
import {
  LayoutDashboard,
  Eye,
  TrendingUp,
  FileText,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Dashboard — Vii Estates Admin",
  description: "Admin dashboard overview",
  robots: "noindex, nofollow",
};

const statCards = [
  {
    label: "Total page views",
    value: "—",
    sub: "Connect analytics",
    icon: Eye,
    href: "/admin/dashboard/settings",
    color: "bg-[#3B82F6]/20 text-[#3B82F6]",
  },
  {
    label: "Search ranking",
    value: "—",
    sub: "Connect Search Console",
    icon: TrendingUp,
    href: "/admin/dashboard/settings",
    color: "bg-emerald-500/20 text-emerald-400",
  },
  {
    label: "Blog posts",
    value: "4",
    sub: "From constants",
    icon: FileText,
    href: "/admin/dashboard/blog",
    color: "bg-[#C9A96E]/20 text-[#C9A96E]",
  },
  {
    label: "Testimonials",
    value: "6",
    sub: "From constants",
    icon: MessageSquare,
    href: "/admin/dashboard/testimonials",
    color: "bg-violet-500/20 text-violet-400",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-white mb-1">Overview</h2>
        <p className="text-white/50 text-sm">
          Welcome back. Here’s a quick summary of your site and content.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6 hover:bg-white/[0.07] hover:border-white/15 transition-all group"
            >
              <div
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center mb-4",
                  card.color
                )}
              >
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-semibold text-white mb-1">
                {card.value}
              </p>
              <p className="text-sm font-medium text-white/70">{card.label}</p>
              <p className="text-xs text-white/40 mt-1">{card.sub}</p>
            </Link>
          );
        })}
      </div>

      {/* Quick actions */}
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Quick actions</h3>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/dashboard/properties"
            className="px-4 py-2 rounded-xl bg-[#3B82F6]/20 text-[#3B82F6] text-sm font-medium hover:bg-[#3B82F6]/30 transition-colors"
          >
            Manage properties
          </Link>
          <Link
            href="/admin/dashboard/areas"
            className="px-4 py-2 rounded-xl bg-white/10 text-white text-sm font-medium hover:bg-white/15 transition-colors"
          >
            Manage areas
          </Link>
          <Link
            href="/admin/dashboard/blog"
            className="px-4 py-2 rounded-xl bg-white/10 text-white text-sm font-medium hover:bg-white/15 transition-colors"
          >
            Edit blog
          </Link>
          <Link
            href="/admin/dashboard/testimonials"
            className="px-4 py-2 rounded-xl bg-white/10 text-white text-sm font-medium hover:bg-white/15 transition-colors"
          >
            Edit testimonials
          </Link>
          <Link
            href="/admin/dashboard/faq"
            className="px-4 py-2 rounded-xl bg-white/10 text-white text-sm font-medium hover:bg-white/15 transition-colors"
          >
            Edit FAQ
          </Link>
          <Link
            href="/admin/dashboard/about"
            className="px-4 py-2 rounded-xl bg-white/10 text-white text-sm font-medium hover:bg-white/15 transition-colors"
          >
            Edit About page
          </Link>
          <Link
            href="/admin/dashboard/partners"
            className="px-4 py-2 rounded-xl bg-white/10 text-white text-sm font-medium hover:bg-white/15 transition-colors"
          >
            Manage partners
          </Link>
        </div>
      </div>

      {/* Placeholder for analytics */}
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-8 text-center">
        <LayoutDashboard className="w-12 h-12 text-white/20 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-white mb-2">
          Analytics & SEO
        </h3>
        <p className="text-sm text-white/50 max-w-md mx-auto">
          Connect Vercel Analytics, Google Analytics, or Search Console in
          Settings to see visitor counts and search performance here.
        </p>
        <Link
          href="/admin/dashboard/settings"
          className="inline-block mt-4 px-5 py-2.5 rounded-xl bg-[#3B82F6] text-white text-sm font-medium hover:bg-[#3B82F6]/90 transition-colors"
        >
          Go to Settings
        </Link>
      </div>
    </div>
  );
}
