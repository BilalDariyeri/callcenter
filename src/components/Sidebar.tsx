"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, MessageSquare, Briefcase, Settings, Phone } from 'lucide-react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Messages', href: '/messages', icon: MessageSquare },
  { name: 'CRM & Upsell', href: '/crm', icon: Briefcase },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-panel border-r border-panel-border flex flex-col shrink-0 overflow-y-auto">
      <div className="h-16 flex items-center gap-3 px-6 border-b border-panel-border shrink-0">
        <div className="w-8 h-8 rounded bg-accent-cyan flex justify-center items-center shrink-0">
          <Phone className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-lg font-bold tracking-tight text-white leading-tight">
          Callcenter <br />
          <span className="text-accent-cyan-text text-sm font-semibold">AgenticAI</span>
        </h1>
      </div>

      <nav className="flex-1 py-6 px-3 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors group",
                isActive 
                  ? "bg-accent-cyan/10 text-accent-cyan-text" 
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-accent-cyan-text" : "text-slate-500 group-hover:text-slate-300")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-panel-border">
        <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
          <h4 className="text-xs font-semibold text-slate-300 mb-1">System Status</h4>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            All Services Operational
          </div>
        </div>
      </div>
    </aside>
  );
}
