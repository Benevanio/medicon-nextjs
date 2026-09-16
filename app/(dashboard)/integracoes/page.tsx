"use client";
import { Card } from "@/components/card";
import { StatusBadge } from "@/components/status-badge";
import { integracoes } from "@/mock/integracoes";
import { ChevronRight } from "lucide-react";
import {
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

const requestsData = [
  { name: "09:00", requests: 1200, errors: 40 },
  { name: "12:00", requests: 2400, errors: 80 },
  { name: "15:00", requests: 1800, errors: 60 },
  { name: "18:00", requests: 3200, errors: 100 },
  { name: "21:00", requests: 2800, errors: 90 },
];

export default function IntegracoesPage() {
  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Integrações</h1>
          <p className="text-sm text-slate-500 mt-1">
            Monitoramento de integrações técnicas.
          </p>
        </div>
      </div>

      <Card title="Requisições e Erros">
        <div className="p-6">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={requestsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                }}
              />
              <LineChart data={requestsData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="date" />

                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="requests"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  yAxisId="left"
                />

                <Line
                  type="monotone"
                  dataKey="errors"
                  stroke="#f43f5e"
                  strokeWidth={2}
                  yAxisId="right"
                />
              </LineChart>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card title="Endpoints Integrados">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-slate-700">
                  Nome
                </th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">
                  Protocolo
                </th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">
                  Endpoint
                </th>
                <th className="px-6 py-3 text-center font-medium text-slate-700">
                  Status
                </th>
                <th className="px-6 py-3 text-right font-medium text-slate-700">
                  Latência
                </th>
                <th className="px-6 py-3 text-right font-medium text-slate-700">
                  Disponibilidade
                </th>
                <th className="px-6 py-3 text-right font-medium text-slate-700">
                  Requisições
                </th>
                <th className="px-6 py-3 text-right font-medium text-slate-700">
                  Erros
                </th>
                <th className="px-6 py-3 text-center font-medium text-slate-700">
                  Ação
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {integracoes.map((int) => (
                <tr key={int.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-700 font-medium">
                    {int.nome}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    <span className="px-2 py-1 bg-slate-100 rounded text-xs font-medium">
                      {int.protocolo}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 text-xs font-mono">
                    {int.endpoint.substring(0, 35)}...
                  </td>
                  <td className="px-6 py-4 text-center">
                    <StatusBadge status={int.status} />
                  </td>
                  <td className="px-6 py-4 text-right text-slate-700">
                    {int.latencia}ms
                  </td>
                  <td className="px-6 py-4 text-right text-emerald-600 font-medium">
                    {int.disponibilidade}%
                  </td>
                  <td className="px-6 py-4 text-right text-slate-700">
                    {int.requests.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right text-rose-600 font-medium">
                    {int.erros}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-blue-600">
                      <ChevronRight size={18} />
                    </button>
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
