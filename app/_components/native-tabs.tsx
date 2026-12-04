"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Milk,
  Users,
  MoreHorizontal,
  Wallet,
  User,
  Building2,
  CreditCard,
  ShieldCheck,
  LayoutDashboard,
} from "lucide-react";
import type { ComponentType } from "react";

type TabItem = {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  exact?: boolean;
};

const COLLECTOR_TABS: TabItem[] = [
  { label: "Home", href: "/collector", icon: Home, exact: true },
  { label: "Collections", href: "/collector/collections", icon: Milk },
  { label: "Farmers", href: "/collector/farmers", icon: Users },
  { label: "More", href: "/collector/more", icon: MoreHorizontal },
];

const FARMER_TABS: TabItem[] = [
  { label: "Home", href: "/farmer", icon: Home, exact: true },
  { label: "Deliveries", href: "/farmer/collections", icon: Milk },
  { label: "Payments", href: "/farmer/payments", icon: Wallet },
  { label: "Profile", href: "/farmer/profile", icon: User },
];

const COOP_TABS: TabItem[] = [
  { label: "Overview", href: "/cooperatives", icon: Building2, exact: true },
  { label: "Farmers", href: "/cooperatives/farmers", icon: Users },
  { label: "Payments", href: "/cooperatives/payments", icon: CreditCard },
  { label: "Sync", href: "/cooperatives/sync", icon: MoreHorizontal },
];

const SUPERADMIN_TABS: TabItem[] = [
  { label: "Console", href: "/superadmin", icon: LayoutDashboard, exact: true },
  { label: "Co-ops", href: "/superadmin/cooperatives", icon: Building2 },
  { label: "Users", href: "/superadmin/users", icon: ShieldCheck },
  { label: "Activity", href: "/superadmin/activity", icon: MoreHorizontal },
];

function resolveTabs(pathname: string): TabItem[] | null {
  if (pathname.startsWith("/collector")) return COLLECTOR_TABS;
  if (pathname.startsWith("/farmer")) return FARMER_TABS;
  if (pathname.startsWith("/cooperatives")) return COOP_TABS;
  if (pathname.startsWith("/superadmin")) return SUPERADMIN_TABS;
  return null;
}

export function NativeBottomTabs() {
  const pathname = usePathname();
  const tabs = resolveTabs(pathname);

  if (!tabs) return null;

  return (
    <nav
      aria-label="App navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:hidden"
      style={{
        paddingBottom:
          "var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px))",
      }}
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-4 items-center px-1">
        {tabs.map(({ label, href, icon: Icon, exact }) => {
          const isActive = exact
            ? pathname === href
            : pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl px-2 py-1 text-[11px] font-medium transition-transform active:scale-95 ${
                isActive
                  ? "text-primary font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon
                className={`h-5 w-5 ${
                  isActive ? "stroke-[2.4]" : "stroke-[1.8]"
                }`}
              />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
