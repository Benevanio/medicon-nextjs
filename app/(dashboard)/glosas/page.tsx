'use client';
import { useState } from 'react';
import { Card } from '@/components/card';
import { StatusBadge } from '@/components/status-badge';
import { formatCurrency } from '@/lib/utils';
import { glosas } from '@/mock/glosas';
import { ChevronRight, Search } from 'lucide-react';

export default function GlosasPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [page, setPage] = useState(1);

  const filteredGlosas = glosas.filter((glosa) => {
    const matchSearch = glosa.paciente.toLowerCase().includes(searchTerm.toLowerCase()) || glosa.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === 'all' || glosa.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const itemsPerPage = 15;
  const totalPages = Math.ceil(filteredGlosas.length / itemsPerPage);
  const startIdx = (page - 1) * itemsPerPage;
  const displayedGlosas = filteredGlosas.slice(startIdx, startIdx + itemsPerPage);
  const statuses = Array.from(new Set(glosas.map((g) => g.status)));

  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Glosas</h1>
          <p className="text-sm text-slate-500 mt-1">Gestão completa de glosas médicas.</p>
        </div>
      </div>

      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Buscar</label>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Paciente, ID..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }} className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-full focus:outline-none focus:border-blue-500" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Status</label>
            <select value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
              <option value="all">Todos</option>
              {statuses.map((status) => (<option key={status} value={status}>{status}</option>))}
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium">Limpar</button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-slate-700">ID</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Paciente</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Operadora</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Motivo</th>
                <th className="px-6 py-3 text-right font-medium text-slate-700">Faturado</th>
                <th className="px-6 py-3 text-right font-medium text-slate-700">Glosado</th>
                <th className="px-6 py-3 text-right font-medium text-slate-700">Recuperado</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Status</th>
                <th className="px-6 py-3 text-center font-medium text-slate-700">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {displayedGlosas.map((glosa) => (
                <tr key={glosa.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono text-slate-700">{glosa.id}</td>
                  <td className="px-6 py-4 text-slate-700">{glosa.paciente}</td>
                  <td className="px-6 py-4 text-slate-700">{glosa.operadora}</td>
                  <td className="px-6 py-4 text-slate-600 text-xs">{glosa.motivo}</td>
                  <td className="px-6 py-4 text-right text-slate-700">{formatCurrency(glosa.valorFaturado)}</td>
                  <td className="px-6 py-4 text-right font-medium text-rose-600">{formatCurrency(glosa.valorGlosado)}</td>
                  <td className="px-6 py-4 text-right font-medium text-emerald-600">{formatCurrency(glosa.valorRecuperado)}</td>
                  <td className="px-6 py-4"><StatusBadge status={glosa.status} /></td>
                  <td className="px-6 py-4 text-center"><button className="text-blue-600"><ChevronRight size={18} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="text-sm text-slate-600">Mostrando {startIdx + 1} a {Math.min(startIdx + itemsPerPage, filteredGlosas.length)} de {filteredGlosas.length}</div>
          <div className="flex gap-2">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="px-3 py-1 rounded border border-slate-200 text-sm font-medium disabled:opacity-50">Anterior</button>
            <span className="px-3 py-1 text-sm font-medium">Página {page} de {totalPages}</span>
            <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="px-3 py-1 rounded border border-slate-200 text-sm font-medium disabled:opacity-50">Próxima</button>
          </div>
        </div>
      </Card>
    </div>
  );
}
