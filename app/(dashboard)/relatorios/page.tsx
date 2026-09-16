'use client';
import { useState } from 'react';
import { Card } from '@/components/card';
import { relatorios } from '@/mock/usuarios';
import { StatusBadge } from '@/components/status-badge';
import { Download, FileText } from 'lucide-react';

export default function RelatoriosPage() {
  const [filterTipo, setFilterTipo] = useState('all');
  const tipos = ['Glosas', 'Financeiro', 'Recuperação', 'Operadoras', 'Auditoria', 'Processamento'];
  const filteredRelatorios = filterTipo === 'all' ? relatorios : relatorios.filter((r) => r.tipo === filterTipo);

  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Relatórios</h1>
          <p className="text-sm text-slate-500 mt-1">Geração e download de relatórios.</p>
        </div>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold text-slate-900 mb-4">Gerar Novo Relatório</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Tipo</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
              {tipos.map((tipo) => (<option key={tipo} value={tipo}>{tipo}</option>))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Período</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
              <option>Este Mês</option>
              <option>Mês Passado</option>
              <option>Últimos 90 Dias</option>
              <option>Customizado</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Formato</label>
            <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
              <option>XLSX</option>
              <option>PDF</option>
              <option>CSV</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">Gerar</button>
          </div>
        </div>
      </Card>

      <Card title="Relatórios Gerados">
        <div className="p-6 border-b border-slate-200">
          <div className="flex gap-4">
            <select value={filterTipo} onChange={(e) => setFilterTipo(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-lg text-sm">
              <option value="all">Todos os Tipos</option>
              {tipos.map((tipo) => (<option key={tipo} value={tipo}>{tipo}</option>))}
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-slate-700">ID</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Tipo</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Período</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Data Geração</th>
                <th className="px-6 py-3 text-right font-medium text-slate-700">Linhas</th>
                <th className="px-6 py-3 text-center font-medium text-slate-700">Status</th>
                <th className="px-6 py-3 text-center font-medium text-slate-700">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredRelatorios.map((rel) => (
                <tr key={rel.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono text-slate-700">{rel.id}</td>
                  <td className="px-6 py-4 text-slate-700 font-medium"><FileText size={16} className="inline mr-2" />{rel.tipo}</td>
                  <td className="px-6 py-4 text-slate-600">{rel.periodo}</td>
                  <td className="px-6 py-4 text-slate-600">{rel.dataGeracao}</td>
                  <td className="px-6 py-4 text-right text-slate-700">{rel.linhas.toLocaleString()}</td>
                  <td className="px-6 py-4 text-center"><StatusBadge status={rel.status} /></td>
                  <td className="px-6 py-4 text-center"><button className="text-blue-600 hover:text-blue-700"><Download size={18} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
