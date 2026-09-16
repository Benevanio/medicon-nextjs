'use client';
import { useState } from 'react';
import { Card } from '@/components/card';
import { StatusBadge } from '@/components/status-badge';
import { auditoriaEventos } from '@/mock/auditoria';
import { Search } from 'lucide-react';

export default function AuditoriaPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterResultado, setFilterResultado] = useState('all');
  const [page, setPage] = useState(1);

  const filteredEventos = auditoriaEventos.filter((evento) => {
    const matchSearch = evento.usuario.toLowerCase().includes(searchTerm.toLowerCase()) || evento.acao.toLowerCase().includes(searchTerm.toLowerCase());
    const matchResultado = filterResultado === 'all' || evento.resultado === filterResultado;
    return matchSearch && matchResultado;
  });

  const itemsPerPage = 20;
  const totalPages = Math.ceil(filteredEventos.length / itemsPerPage);
  const startIdx = (page - 1) * itemsPerPage;
  const displayedEventos = filteredEventos.slice(startIdx, startIdx + itemsPerPage);

  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Auditoria</h1>
          <p className="text-sm text-slate-500 mt-1">Logs de todas as ações do sistema.</p>
        </div>
      </div>

      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Buscar</label>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Usuário, ação..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }} className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-full focus:outline-none focus:border-blue-500" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Resultado</label>
            <select value={filterResultado} onChange={(e) => { setFilterResultado(e.target.value); setPage(1); }} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
              <option value="all">Todos</option>
              <option value="Success">Sucesso</option>
              <option value="Failed">Falha</option>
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
                <th className="px-6 py-3 text-left font-medium text-slate-700">Data/Hora</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Usuário</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Ação</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Módulo</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Entidade</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">IP</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Resultado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {displayedEventos.map((evento) => (
                <tr key={evento.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-700 text-xs font-mono">{evento.data}</td>
                  <td className="px-6 py-4 text-slate-700">{evento.usuario}</td>
                  <td className="px-6 py-4 text-slate-600 text-xs">{evento.acao.substring(0, 50)}...</td>
                  <td className="px-6 py-4 text-slate-600"><span className="px-2 py-1 bg-slate-100 rounded text-xs">{evento.modulo}</span></td>
                  <td className="px-6 py-4 text-slate-600 text-xs">{evento.entidade}</td>
                  <td className="px-6 py-4 text-slate-400 font-mono text-xs">{evento.ip}</td>
                  <td className="px-6 py-4"><StatusBadge status={evento.resultado} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="text-sm text-slate-600">Mostrando {startIdx + 1} a {Math.min(startIdx + itemsPerPage, filteredEventos.length)} de {filteredEventos.length}</div>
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
