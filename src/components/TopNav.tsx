import { Globe, User } from 'lucide-react';

export default function TopNav() {
  return (
    <header className="h-16 border-b border-panel-border bg-panel flex items-center justify-end px-6 shrink-0 z-10">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 cursor-pointer hover:text-accent-cyan-text transition-colors text-sm font-medium">
          <Globe className="w-4 h-4" />
          <span>EN</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-panel-border flex items-center justify-center cursor-pointer hover:bg-slate-600 transition-colors">
          <User className="w-4 h-4" />
        </div>
      </div>
    </header>
  );
}
