'use client';
import { Card } from '@/components/card';
import { StatusBadge } from '@/components/status-badge';
import { operadoras } from '@/mock/operadoras';
import { Settings, Activity } from 'lucide-react';

export default function OperadorasPage() {
  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Operadoras de Saúde</h1>
          <p className="text-sm text-slate-500 mt-1">Status de integrações com operadoras.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {operadoras.map((op) => (
          <Card key={op.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-semibold text-slate-900">{op.nome}</h3>
              <Settings size={18} className="text-slate-400 cursor-pointer hover:text-slate-600" />
            </div>

            <div className="space-y-3 mb-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-medium text-slate-600">Status</span>
                </div>
                <StatusBadge status={op.status} />
              </div>
              <div>
                <span className="text-xs font-medium text-slate-600">Taxa de Sucesso</span>
                <p className="text-2xl font-bold text-slate-900 mt-1">{op.taxaSucesso}%</p>
              </div>
              <div>
                <span className="text-xs font-medium text-slate-600">Latência</span>
                <p className="text-xl text-slate-700 mt-1">{op.latencia}ms</p>
              </div>
              <div>
                <span className="text-xs font-medium text-slate-600">Arquivo Processados</span>
                <p className="text-lg text-slate-700 mt-1">{op.arquivosProcessados.toLocaleString()}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-slate-600">Erros</span>
                <p className="text-lg text-rose-600 font-medium mt-1">{op.erros}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs text-slate-500">Sincronizado em {op.ultimaSincronizacao}</p>
            </div>

            <button className="w-full mt-4 bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
              <Activity size={16} /> Configurar
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
