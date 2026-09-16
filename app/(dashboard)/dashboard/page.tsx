'use client';

import { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { Download, FileText, Activity, ShieldAlert, CheckCircle2, Clock } from 'lucide-react';
import { Card, KPICard } from '@/components/card';
import { StatusBadge } from '@/components/status-badge';
import { formatCurrency } from '@/lib/utils';
import {
  dashboardKPI,
  evolutionData,
  operadorasChartData,
  motivosData,
  statusProcessamentoData,
  recentGlosas,
} from '@/mock/dashboard';

const COLORS = {
  primary: '#0ea5e9',
  secondary: '#0f172a',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#f43f5e',
};

const MOTIVOS_COLORS = ['#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd', '#e0f2fe'];
const STATUS_COLORS = [COLORS.success, COLORS.primary, COLORS.warning, COLORS.danger];

export default function DashboardPage() {
  const [period, setPeriod] = useState('30');
  const [hospital, setHospital] = useState('all');

  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Dashboard Analítico</h1>
          <p className="text-sm text-slate-500 mt-1">Visão geral financeira e operacional de glosas.</p>
        </div>
        <div className="flex gap-3">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg px-3 py-2 shadow-sm outline-none focus:border-blue-500"
          >
            <option value="7">Últimos 7 dias</option>
            <option value="30">Últimos 30 dias</option>
            <option value="90">Últimos 90 dias</option>
          </select>
          <select
            value={hospital}
            onChange={(e) => setHospital(e.target.value)}
            className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg px-3 py-2 shadow-sm outline-none focus:border-blue-500"
          >
            <option value="all">Todos os Hospitais</option>
            <option value="sao_lucas">Hospital São Lucas</option>
          </select>
          <button className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-sm">
            <Download size={16} /> Exportar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KPICard title="Contas Processadas" value={`${(dashboardKPI.contasProcessadas / 1000).toFixed(1)}K`} change="+12%" trend="up" icon={<FileText size={24} />} color="text-blue-600" />
        <KPICard title="Valor Faturado" value={`R$ ${(dashboardKPI.valorFaturado / 1000000).toFixed(1)}M`} change="+8%" trend="up" icon={<Activity size={24} />} color="text-slate-700" />
        <KPICard title="Valor Glosado" value={`R$ ${(dashboardKPI.valorGlosado / 1000).toFixed(0)}K`} change="-2%" trend="down" icon={<ShieldAlert size={24} />} color="text-rose-600" />
        <KPICard title="Recuperado" value={`R$ ${(dashboardKPI.valorRecuperado / 1000).toFixed(0)}K`} change="+15%" trend="up" icon={<CheckCircle2 size={24} />} color="text-emerald-600" />
        <KPICard title="Taxa Recuperação" value={`${dashboardKPI.taxaRecuperacao}%`} change="+5%" trend="up" icon={<Activity size={24} />} color="text-emerald-600" />
        <KPICard title="Pendentes" value={dashboardKPI.pendentes.toString()} change="-10" trend="down" icon={<Clock size={24} />} color="text-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Evolução de Glosas e Recuperações">
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={evolutionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" dataKey="glosado" stroke={COLORS.danger} strokeWidth={2} />
                <Line type="monotone" dataKey="recuperado" stroke={COLORS.success} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Glosas por Operadora">
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={operadorasChartData} cx="50%" cy="50%" outerRadius={100} fill="#8884d8" dataKey="value" label={(entry) => `${entry.name}: R$ ${(entry.value / 1000).toFixed(0)}K`}>
                  {operadorasChartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={MOTIVOS_COLORS[index % MOTIVOS_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value as number)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Motivos das Glosas">
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={motivosData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                <Bar dataKey="value" fill={COLORS.primary} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Status de Processamento">
          <div className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={statusProcessamentoData} cx="50%" cy="50%" outerRadius={100} fill="#8884d8" dataKey="value" label={(entry) => `${entry.name}: ${entry.value}%`}>
                  {statusProcessamentoData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={STATUS_COLORS[index % STATUS_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card title="Glosas Recentes">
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
                <th className="px-6 py-3 text-left font-medium text-slate-700">Status</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Auditor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {recentGlosas.map((glosa) => (
                <tr key={glosa.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono text-slate-700">{glosa.id}</td>
                  <td className="px-6 py-4 text-slate-700">{glosa.paciente}</td>
                  <td className="px-6 py-4 text-slate-700">{glosa.operadora}</td>
                  <td className="px-6 py-4 text-slate-600 text-xs">{glosa.motivo}</td>
                  <td className="px-6 py-4 text-right text-slate-700">{formatCurrency(glosa.faturado)}</td>
                  <td className="px-6 py-4 text-right text-rose-600 font-medium">{formatCurrency(glosa.glosado)}</td>
                  <td className="px-6 py-4"><StatusBadge status={glosa.status} /></td>
                  <td className="px-6 py-4 text-slate-600">{glosa.auditor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 text-center text-sm text-slate-500">
          Fim dos registros
        </div>
      </Card>
    </div>
  );
}
