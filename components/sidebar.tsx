'use client';

import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, FileText, ShieldAlert, FileSearch, Network,
  Activity, Users, Settings, LogOut, ChevronDown,
  Building2, ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/contas', label: 'Contas Médicas', icon: FileText },
    { path: '/glosas', label: 'Glosas', icon: ShieldAlert },
    { path: '/xml', label: 'XML / Documentos', icon: FileSearch },
    { path: '/operadoras', label: 'Operadoras', icon: Building2 },
    { path: '/integracoes', label: 'Integrações', icon: Network },
    { path: '/relatorios', label: 'Relatórios', icon: Activity },
    { path: '/auditoria', label: 'Auditoria', icon: ShieldCheck },
    { path: '/usuarios', label: 'Usuários', icon: Users },
    { path: '/configuracoes', label: 'Configurações', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#0f172a] text-slate-300 flex flex-col flex-shrink-0 border-r border-slate-800 h-screen sticky top-0">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <div className="flex items-center gap-2 text-white">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Activity size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">MediCon</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => router.push(item.path)}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
              pathname === item.path
                ? 'bg-blue-600/10 text-blue-400'
                : 'hover:bg-slate-800/50 hover:text-white'
            )}
          >
            <item.icon size={18} className={pathname === item.path ? 'text-blue-500' : 'text-slate-400'} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800 bg-[#0b1120]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 uppercase font-semibold tracking-wider">Organização</span>
            <span className="text-sm text-white font-medium truncate w-40">Hospital São Lucas</span>
          </div>
          <ChevronDown size={14} className="text-slate-500" />
        </div>
        <div className="flex items-center gap-1 mb-4 text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded w-fit">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
          Produção
        </div>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold text-white border border-slate-600">
            JS
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Juliana Souza</p>
            <p className="text-xs text-slate-400 truncate">Auditora Sênior</p>
          </div>
          <button className="p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-slate-700 transition-colors">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
