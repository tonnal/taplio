"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  PenSquare,
  Calendar,
  Sparkles,
  MessageCircle,
  BarChart3,
  Users,
  Presentation,
  Building2,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Create", href: "/create", icon: PenSquare },
  { label: "Schedule", href: "/schedule", icon: Calendar },
  { label: "Inspiration", href: "/inspiration", icon: Sparkles },
  { label: "Engage", href: "/engage", icon: MessageCircle },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Contacts", href: "/contacts", icon: Users },
  { label: "Carousel", href: "/carousel", icon: Presentation },
  { label: "Team", href: "/team", icon: Building2 },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "flex flex-col border-r bg-card transition-all duration-200",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-14 items-center gap-2 border-b px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A66C2] text-white font-bold text-sm">
          T
        </div>
        {!collapsed && (
          <span className="text-lg font-bold">Taplio</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-2">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-[#0A66C2]/10 text-[#0A66C2]"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Separator />

      {/* AI Credits */}
      {!collapsed && (
        <div className="p-4">
          <div className="rounded-lg bg-[#0A66C2]/5 p-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Zap className="h-4 w-4 text-[#0A66C2]" />
              AI Credits
            </div>
            <div className="mt-2 h-2 rounded-full bg-[#0A66C2]/10">
              <div className="h-full w-1/3 rounded-full bg-[#0A66C2]" />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">33 / 100 used</p>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <div className="border-t p-2">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-center"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>
    </aside>
  );
}
