export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const formatDate = (date: string): string => {
  try {
    const d = new Date(date);
    return d.toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  } catch {
    return date;
  }
};

export const formatDateTime = (date: string): string => {
  try {
    const d = new Date(date);
    return d.toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return date;
  }
};

export const getStatusColor = (status: string): string => {
  const statusMap: Record<string, string> = {
    'Ativo': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Inativo': 'bg-slate-100 text-slate-700 border-slate-200',
    'Pendente': 'bg-amber-50 text-amber-700 border-amber-200',
    'Em Análise': 'bg-blue-50 text-blue-700 border-blue-200',
    'Recuperada': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Rejeitada': 'bg-rose-50 text-rose-700 border-rose-200',
    'Processando': 'bg-indigo-50 text-indigo-700 border-indigo-200',
    'Contestada': 'bg-orange-50 text-orange-700 border-orange-200',
    'Paga': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Parcial': 'bg-amber-50 text-amber-700 border-amber-200',
    'Glosada': 'bg-rose-50 text-rose-700 border-rose-200',
    'completed': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'processing': 'bg-blue-50 text-blue-700 border-blue-200',
    'failed': 'bg-rose-50 text-rose-700 border-rose-200',
    'queued': 'bg-slate-100 text-slate-700 border-slate-200',
    'retrying': 'bg-orange-50 text-orange-700 border-orange-200',
    'Success': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Failed': 'bg-rose-50 text-rose-700 border-rose-200',
    'Produção': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Homologação': 'bg-blue-50 text-blue-700 border-blue-200',
    'Administrador': 'bg-purple-50 text-purple-700 border-purple-200',
    'Auditor': 'bg-blue-50 text-blue-700 border-blue-200',
    'Gestor': 'bg-indigo-50 text-indigo-700 border-indigo-200',
    'Operador': 'bg-slate-100 text-slate-700 border-slate-200',
    'Visualizador': 'bg-cyan-50 text-cyan-700 border-cyan-200',
  };
  return statusMap[status] || 'bg-slate-100 text-slate-700 border-slate-200';
};

export const getStatusLabel = (status: string): string => {
  const statusMap: Record<string, string> = {
    'completed': 'Concluído',
    'processing': 'Processando',
    'failed': 'Falha',
    'queued': 'Na Fila',
    'retrying': 'Reenviando',
  };
  return statusMap[status] || status;
};

export const cn = (...classes: (string | boolean | undefined | null)[]): string => {
  return classes.filter(Boolean).join(' ');
};
