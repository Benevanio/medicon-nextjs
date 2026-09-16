export interface Conta {
  id: string;
  paciente: string;
  hospital: string;
  operadora: string;
  atendimento: string;
  valorFaturado: number;
  valorPago: number;
  valorGlosado: number;
  status: 'Paga' | 'Parcial' | 'Glosada' | 'Contestada' | 'Pendente';
  data: string;
}

export interface Glosa {
  id: string;
  conta: string;
  paciente: string;
  hospital?: string;
  operadora: string;
  motivo: string;
  valorFaturado: number;
  valorGlosado: number;
  valorRecuperado: number;
  status: 'Pendente' | 'Em Análise' | 'Recuperada' | 'Rejeitada' | 'Processando' | 'Contestada';
  auditor: string;
  data: string;
  itensGlosados?: GlosaItem[];
}

export interface GlosaItem {
  id: string;
  codigoTUSS: string;
  descricao: string;
  quantidade: number;
  valor: number;
  valorGlosado: number;
  codigoMotivo: string;
}

export interface XMLJob {
  id: string;
  arquivo: string;
  tipo: string;
  status: 'queued' | 'processing' | 'completed' | 'failed' | 'retrying';
  inicio: string;
  duracao: string;
  tentativas: number;
  worker: string;
}

export interface Operadora {
  id: string;
  nome: string;
  status: 'Ativo' | 'Inativo';
  ultimaSincronizacao: string;
  taxaSucesso: number;
  latencia: number;
  arquivosProcessados: number;
  erros: number;
  protocolo?: string;
  endpoint?: string;
  ambiente?: 'Produção' | 'Homologação';
}

export interface Integracao {
  id: string;
  nome: string;
  protocolo: 'TISS' | 'SOAP/WSDL' | 'REST';
  status: 'Ativo' | 'Inativo';
  endpoint: string;
  latencia: number;
  disponibilidade: number;
  requests: number;
  erros: number;
  retries: number;
  ultimaSincronizacao: string;
}

export interface Relatorio {
  id: string;
  tipo: 'Glosas' | 'Financeiro' | 'Recuperação' | 'Operadoras' | 'Auditoria' | 'Processamento';
  periodo: string;
  dataGeracao: string;
  status: 'Gerado' | 'Processando';
  linhas: number;
}

export interface AuditoriaEvento {
  id: string;
  data: string;
  usuario: string;
  acao: string;
  modulo: string;
  entidade: string;
  ip: string;
  resultado: 'Success' | 'Failed';
}

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  perfil: 'Administrador' | 'Auditor' | 'Gestor' | 'Operador' | 'Visualizador';
  organizacao: string;
  status: 'Ativo' | 'Inativo';
  ultimoAcesso: string;
}

export interface DashboardKPI {
  contasProcessadas: number;
  valorFaturado: number;
  valorGlosado: number;
  valorRecuperado: number;
  taxaRecuperacao: number;
  pendentes: number;
}

export interface GlosaTimeline {
  etapa: string;
  data: string;
  status: 'Completo' | 'Pendente' | 'Em Progresso';
}
