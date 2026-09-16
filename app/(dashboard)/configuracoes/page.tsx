'use client';
import { useState } from 'react';
import { Card } from '@/components/card';
import { Check, Shield, Bell, Server } from 'lucide-react';

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState('organizacao');

  const tabs = [
    { id: 'organizacao', label: 'Organização', icon: <Server size={18} /> },
    { id: 'preferencias', label: 'Preferências', icon: <Check size={18} /> },
    { id: 'seguranca', label: 'Segurança', icon: <Shield size={18} /> },
    { id: 'notificacoes', label: 'Notificações', icon: <Bell size={18} /> },
  ];

  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Configurações</h1>
          <p className="text-sm text-slate-500 mt-1">Personalize suas preferências e configurações.</p>
        </div>
      </div>

      {/* Tabs */}
      <Card>
        <div className="flex border-b border-slate-200 bg-slate-50">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 font-medium text-sm flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600 bg-white'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Organização Tab */}
      {activeTab === 'organizacao' && (
        <Card title="Configurações de Organização" className="p-6">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-2">Nome da Organização</label>
                <input type="text" defaultValue="Hospital São Lucas" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-2">CNPJ</label>
                <input type="text" defaultValue="12.345.678/0001-90" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-slate-700 block mb-2">Endereço</label>
                <input type="text" defaultValue="Rua das Flores, 123 - São Paulo, SP" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-slate-700 block mb-2">Unidade</label>
                <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                  <option>Matriz</option>
                  <option>Filial 1</option>
                  <option>Filial 2</option>
                </select>
              </div>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium">Salvar Alterações</button>
          </div>
        </Card>
      )}

      {/* Preferências Tab */}
      {activeTab === 'preferencias' && (
        <Card title="Preferências" className="p-6">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-2">Idioma</label>
                <select defaultValue="pt-BR" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                  <option value="pt-BR">Português (Brasil)</option>
                  <option value="en-US">English (USA)</option>
                  <option value="es-ES">Español</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-2">Timezone</label>
                <select defaultValue="America/Sao_Paulo" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                  <option value="America/Sao_Paulo">America/São Paulo</option>
                  <option value="America/Brasilia">America/Brasília</option>
                  <option value="UTC">UTC</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-2">Moeda</label>
                <select defaultValue="BRL" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
                  <option value="BRL">Real Brasileiro (BRL)</option>
                  <option value="USD">Dólar (USD)</option>
                  <option value="EUR">Euro (EUR)</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-2">Itens por Página</label>
                <input type="number" defaultValue="20" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" />
              </div>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium">Salvar Preferências</button>
          </div>
        </Card>
      )}

      {/* Segurança Tab */}
      {activeTab === 'seguranca' && (
        <Card title="Configurações de Segurança" className="p-6">
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-slate-900 mb-2">Autenticação de Dois Fatores</h4>
              <p className="text-sm text-slate-600 mb-4">Adicione uma camada extra de segurança à sua conta.</p>
              <button className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium">Ativar 2FA</button>
            </div>
            <div className="border-t border-slate-200 pt-6">
              <h4 className="font-medium text-slate-900 mb-4">Timeout de Sessão</h4>
              <div className="space-y-3">
                <label className="flex items-center gap-3">
                  <input type="radio" name="timeout" value="15" defaultChecked className="rounded" />
                  <span className="text-sm text-slate-700">15 minutos</span>
                </label>
                <label className="flex items-center gap-3">
                  <input type="radio" name="timeout" value="30" className="rounded" />
                  <span className="text-sm text-slate-700">30 minutos</span>
                </label>
                <label className="flex items-center gap-3">
                  <input type="radio" name="timeout" value="60" className="rounded" />
                  <span className="text-sm text-slate-700">1 hora</span>
                </label>
              </div>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium mt-4">Salvar Configurações de Segurança</button>
          </div>
        </Card>
      )}

      {/* Notificações Tab */}
      {activeTab === 'notificacoes' && (
        <Card title="Configurações de Notificações" className="p-6">
          <div className="space-y-4">
            <label className="flex items-center gap-3 p-3 rounded border border-slate-200 hover:bg-slate-50 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded" />
              <div>
                <p className="text-sm font-medium text-slate-900">E-mail sobre novas glosas</p>
                <p className="text-xs text-slate-600">Receba alertas quando novas glosas forem detectadas</p>
              </div>
            </label>
            <label className="flex items-center gap-3 p-3 rounded border border-slate-200 hover:bg-slate-50 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded" />
              <div>
                <p className="text-sm font-medium text-slate-900">Alertas de falha de processamento</p>
                <p className="text-xs text-slate-600">Notificações quando um arquivo XML falha ao processar</p>
              </div>
            </label>
            <label className="flex items-center gap-3 p-3 rounded border border-slate-200 hover:bg-slate-50 cursor-pointer">
              <input type="checkbox" className="rounded" />
              <div>
                <p className="text-sm font-medium text-slate-900">Relatórios mensais</p>
                <p className="text-xs text-slate-600">Enviar resumo mensal por e-mail</p>
              </div>
            </label>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium mt-4">Salvar Preferências de Notificação</button>
          </div>
        </Card>
      )}
    </div>
  );
}
