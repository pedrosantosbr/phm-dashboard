"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShieldAlert,
  FileCode2,
  PhoneCall,
  HeartPulse,
  Plug,
  ScrollText,
  Users,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  icon: LucideIcon;
  label: string;
  badge?: string;
}

interface NavSection {
  label: string;
  items: NavItem[];
}

const SECTIONS: NavSection[] = [
  {
    label: "Operação Clínica",
    items: [
      { href: "/", icon: LayoutDashboard, label: "Início" },
      {
        href: "/patients",
        icon: HeartPulse,
        label: "Utentes",
      },
      {
        href: "/alerts",
        icon: ShieldAlert,
        label: "Alertas",
        badge: "MediGuard",
      },
      {
        href: "/codes",
        icon: FileCode2,
        label: "Codificação",
        badge: "CodiCare",
      },
      {
        href: "/calls",
        icon: PhoneCall,
        label: "Chamadas",
        badge: "MediCall",
      },
    ],
  },
  {
    label: "Sistema",
    items: [
      { href: "/integrations", icon: Plug, label: "Integrações" },
      { href: "/audit", icon: ScrollText, label: "Auditoria" },
      { href: "/team", icon: Users, label: "Equipa" },
      { href: "/settings", icon: Settings, label: "Definições" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-[260px] shrink-0 flex-col border-r border-line bg-bone-light/60 sticky top-0 h-screen">
      {/* Brand */}
      <div className="px-6 pt-6 pb-8 border-b border-line">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="display text-[28px] leading-none">PHM Care</span>
          <span className="label text-ink-mute">Health</span>
        </Link>
        <div className="mt-4 flex items-center gap-2 label text-ink-mute">
          <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse-soft" />
          <span>Operacional · 38ms</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-quiet px-3 py-6 space-y-8">
        {SECTIONS.map((section) => (
          <div key={section.label}>
            <div className="label text-ink-mute px-3 mb-3">
              — {section.label}
            </div>
            <ul className="space-y-px">
              {section.items.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "group flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
                        "text-[14px] text-ink-soft hover:text-ink hover:bg-bone-dark/40",
                        active && "bg-bone-dark/60 text-ink"
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-[15px] h-[15px] shrink-0 transition-colors",
                          active ? "text-clay" : "text-ink-mute"
                        )}
                      />
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span
                          className={cn(
                            "label text-[9px] px-1.5 py-0.5 rounded-sm transition-colors",
                            active
                              ? "bg-clay/15 text-clay-deep"
                              : "bg-bone-dark/60 text-ink-mute"
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 py-5 border-t border-line">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-ink text-bone-light flex items-center justify-center display text-[14px]">
            P
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[13px] text-ink truncate">Pedro Santos</div>
            <div className="label text-ink-mute truncate">CMO · Hosp. S.B.</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
