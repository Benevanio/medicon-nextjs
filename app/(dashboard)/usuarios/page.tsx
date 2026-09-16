'use client';
import { useState } from 'react';
import { Card } from '@/components/card';
import { StatusBadge } from '@/components/status-badge';
import { usuarios } from '@/mock/usuarios';
import { Search, Edit2, Plus } from 'lucide-react';

export default function UsuariosPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPerfil, setFilterPerfil] = useState('all');
  const [page, setPage] = useState(1);

  const filteredUsuarios = usuarios.filter((user) => {
    const matchSearch = user.nome.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchPerfil = filterPerfil === 'all' || user.perfil === filterPerfil;
    return matchSearch && matchPerfil;
  });

  const itemsPerPage = 15;
  const totalPages = Math.ceil(filteredUsuarios.length / itemsPerPage);
  const startIdx = (page - 1) * itemsPerPage;
  const displayedUsuarios = filteredUsuarios.slice(startIdx, startIdx + itemsPerPage);
  const perfis = Array.from(new Set(usuarios.map((u) => u.perfil)));

  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Usuários</h1>
          <p className="text-sm text-slate-500 mt-1">Gerenciamento de usuários e permissões.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
          <Plus size={16} /> Novo Usuário
        </button>
      </div>

      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Buscar</label>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Nome, email..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }} className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-full focus:outline-none focus:border-blue-500" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-2">Perfil</label>
            <select value={filterPerfil} onChange={(e) => { setFilterPerfil(e.target.value); setPage(1); }} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm">
              <option value="all">Todos</option>
              {perfis.map((perfil) => (<option key={perfil} value={perfil}>{perfil}</option>))}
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
                <th className="px-6 py-3 text-left font-medium text-slate-700">Nome</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">E-mail</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Perfil</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Organização</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Status</th>
                <th className="px-6 py-3 text-left font-medium text-slate-700">Último Acesso</th>
                <th className="px-6 py-3 text-center font-medium text-slate-700">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {displayedUsuarios.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-700 font-medium">{user.nome}</td>
                  <td className="px-6 py-4 text-slate-600 text-sm">{user.email}</td>
                  <td className="px-6 py-4"><StatusBadge status={user.perfil} /></td>
                  <td className="px-6 py-4 text-slate-600 text-xs">{user.organizacao}</td>
                  <td className="px-6 py-4"><StatusBadge status={user.status} /></td>
                  <td className="px-6 py-4 text-slate-600 text-xs">{user.ultimoAcesso}</td>
                  <td className="px-6 py-4 text-center"><button className="text-blue-600 hover:text-blue-700"><Edit2 size={16} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="text-sm text-slate-600">Mostrando {startIdx + 1} a {Math.min(startIdx + itemsPerPage, filteredUsuarios.length)} de {filteredUsuarios.length}</div>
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
