export const dashboardKPI = {
  contasProcessadas: 45200,
  valorFaturado: 12400000,
  valorGlosado: 1200000,
  valorRecuperado: 840000,
  taxaRecuperacao: 70,
  pendentes: 342,
};

export const evolutionData = [
  { name: '01/09', glosado: 45000, recuperado: 12000 },
  { name: '05/09', glosado: 52000, recuperado: 25000 },
  { name: '10/09', glosado: 38000, recuperado: 30000 },
  { name: '15/09', glosado: 65000, recuperado: 42000 },
  { name: '20/09', glosado: 48000, recuperado: 45000 },
  { name: '25/09', glosado: 55000, recuperado: 38000 },
  { name: '30/09', glosado: 41000, recuperado: 39000 },
];

export const operadorasChartData = [
  { name: 'Unimed', value: 420000 },
  { name: 'Bradesco', value: 380000 },
  { name: 'SulAmérica', value: 290000 },
  { name: 'Hapvida', value: 210000 },
  { name: 'Outros', value: 150000 },
];

export const motivosData = [
  { name: 'Código Inválido', value: 35 },
  { name: 'Documentação', value: 25 },
  { name: 'Procedimento', value: 20 },
  { name: 'Elegibilidade', value: 10 },
  { name: 'Outros', value: 10 },
];

export const statusProcessamentoData = [
  { name: 'Concluído', value: 65 },
  { name: 'Processando', value: 15 },
  { name: 'Aguardando', value: 12 },
  { name: 'Erro', value: 8 },
];

export const recentGlosas = [
  { id: 'GL-2023-8492', paciente: 'Maria S. Oliveira', operadora: 'Unimed Nacional', faturado: 12500.00, glosado: 2450.00, motivo: 'Documentação Incompleta', status: 'Pendente', data: '15/09/2026', auditor: 'Carlos V.', recuperado: 0 },
  { id: 'GL-2023-8491', paciente: 'João R. Santos', operadora: 'Bradesco Saúde', faturado: 8900.00, glosado: 8900.00, motivo: 'Elegibilidade', status: 'Em Análise', data: '14/09/2026', auditor: 'Ana P.', recuperado: 0 },
  { id: 'GL-2023-8490', paciente: 'Roberto F. Costa', operadora: 'SulAmérica', faturado: 45000.00, glosado: 5200.00, motivo: 'Código TUSS Inválido', status: 'Recuperada', data: '12/09/2026', auditor: 'Marcos T.', recuperado: 5200 },
  { id: 'GL-2023-8489', paciente: 'Luciana M. Silva', operadora: 'Hapvida', faturado: 3200.00, glosado: 3200.00, motivo: 'Procedimento não coberto', status: 'Rejeitada', data: '10/09/2026', auditor: 'Juliana C.', recuperado: 0 },
  { id: 'GL-2023-8488', paciente: 'Fernando A. Lima', operadora: 'Unimed Nacional', faturado: 18400.00, glosado: 1200.00, motivo: 'Divergência de Valores', status: 'Processando', data: '09/09/2026', auditor: 'Sistema', recuperado: 0 },
];
