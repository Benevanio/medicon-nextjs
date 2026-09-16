'use client';

import { Search, ShieldAlert } from 'lucide-react';
import { usePathname } from 'next/navigation';

const pageNames: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/contas': 'Contas Médicas',
  '/glosas': 'Glosas',
  '/xml': 'XML / Documentos',
  '/operadoras': 'Operadoras',
  '/integracoes': 'Integrações',
  '/relatorios': 'Relatórios',
  '/auditoria': 'Auditoria',
  '/usuarios': 'Usuários',
  '/configuracoes': 'Configurações',
};

export function Header() {
  const pathname = usePathname();
  const pageTitle = pageNames[pathname] || pathname;

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 flex-shrink-0 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center gap-4 text-sm text-slate-500">
        <span className="font-medium text-slate-700 capitalize">{pageTitle}</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Busca global (Pacientes, IDs...)"
            className="pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 w-64 focus:bg-white transition-colors"
          />
        </div>
        <button className="relative p-2 text-slate-400 hover:text-slate-700 transition-colors">
          <ShieldAlert size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
        </button>
      </div>
    </header>
  );
}
