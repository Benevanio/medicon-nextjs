'use client';
import { useState } from 'react';
import { Card } from '@/components/card';
import { StatusBadge } from '@/components/status-badge';
import { xmlJobs } from '@/mock/xml-jobs';
import { Upload, ChevronRight, RefreshCw } from 'lucide-react';

export default function XMLPage() {
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success'>('idle');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredJobs = filterStatus === 'all' ? xmlJobs : xmlJobs.filter((job) => job.status === filterStatus);
  const statuses = Array.from(new Set(xmlJobs.map((j) => j.status)));

  const handleUpload = () => {
    setUploadStatus('uploading');
    setTimeout(() => setUploadStatus('success'), 1500);
    setTimeout(() => setUploadStatus('idle'), 3000);
  };

  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">XML / Documentos</h1>
          <p className="text-sm text-slate-500 mt-1">Processamento e upload de arquivos XML.</p>
        </div>
      </div>

      <Card className="p-12 border-2 border-dashed border-blue-300 bg-blue-50/30 text-center cursor-pointer hover:bg-blue-50">
        <Upload size={48} className="mx-auto text-blue-500 mb-4" />
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Arraste arquivos aqui</h3>
        <p className="text-sm text-slate-600 mb-4">ou</p>
        <button onClick={handleUpload} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
          Selecionar Arquivos
        </button>
        {uploadStatus === 'uploading' && <p className="text-sm text-blue-600 mt-4">Processando arquivo...</p>}
        {uploadStatus === 'success' && <p className="text-sm text-emerald-600 mt-4">Upload concluído com sucesso!</p>}
      </Card>

      <Card title="Processamento de Jobs">
        <div className="p-6 border-b border-slate-200">
          <div className="flex gap-4">
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border border-slate-200 rounded-lg text-sm">
              <option value="all">Todos os Status</option>
              {statuses.map((status) => (<option key={status} value={status}>{status}</option>))}
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Job ID</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Arquivo</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Tipo</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Status</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Início</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Duração</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Tentativas</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Worker</th>
                <th className="px-6 py-3 text-center font-medium text-slate-700">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredJobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono text-slate-700">{job.id}</td>
                  <td className="px-6 py-4 text-slate-700 text-xs">{job.arquivo}</td>
                  <td className="px-6 py-4 text-slate-600 text-xs">{job.tipo}</td>
                  <td className="px-6 py-4"><StatusBadge status={job.status} /></td>
                  <td className="px-6 py-4 text-slate-600">{job.inicio}</td>
                  <td className="px-6 py-4 text-slate-600">{job.duracao}</td>
                  <td className="px-6 py-4 text-slate-700">{job.tentativas}</td>
                  <td className="px-6 py-4 text-slate-600 text-xs">{job.worker}</td>
                  <td className="px-6 py-4 text-center flex gap-2 justify-center">
                    <button className="text-blue-600 hover:text-blue-700"><ChevronRight size={16} /></button>
                    <button className="text-slate-600 hover:text-slate-700"><RefreshCw size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
