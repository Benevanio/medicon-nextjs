import type { XMLJob } from '@/types';

export const xmlJobs: XMLJob[] = [
  { id: 'JOB-9923', arquivo: 'lote_unimed_setembro.xml', tipo: 'TISS 3.05', status: 'completed', inicio: 'Hoje 14:30', duracao: '45s', tentativas: 1, worker: 'worker-node-01' },
  { id: 'JOB-9924', arquivo: 'faturamento_bradesco.xml', tipo: 'TISS 3.05', status: 'processing', inicio: 'Hoje 15:10', duracao: '2m 15s', tentativas: 1, worker: 'worker-node-03' },
  { id: 'JOB-9925', arquivo: 'recurso_sulamerica.xml', tipo: 'TISS 3.05', status: 'failed', inicio: 'Hoje 15:15', duracao: '12s', tentativas: 3, worker: 'worker-node-02' },
  { id: 'JOB-9926', arquivo: 'lote_hapvida_v2.xml', tipo: 'TISS 3.04', status: 'queued', inicio: '-', duracao: '-', tentativas: 0, worker: '-' },
  { id: 'JOB-9927', arquivo: 'integracao_cassi.xml', tipo: 'TISS 3.05', status: 'completed', inicio: 'Hoje 14:00', duracao: '1m 20s', tentativas: 1, worker: 'worker-node-01' },
  { id: 'JOB-9928', arquivo: 'faturamento_amil.xml', tipo: 'TISS 3.06', status: 'completed', inicio: 'Hoje 13:45', duracao: '38s', tentativas: 1, worker: 'worker-node-04' },
  { id: 'JOB-9929', arquivo: 'recurso_porto_seguro.xml', tipo: 'TISS 3.05', status: 'failed', inicio: 'Hoje 13:20', duracao: '8s', tentativas: 2, worker: 'worker-node-03' },
  { id: 'JOB-9930', arquivo: 'lote_vivest.xml', tipo: 'TISS 3.05', status: 'completed', inicio: 'Hoje 13:00', duracao: '52s', tentativas: 1, worker: 'worker-node-02' },
  { id: 'JOB-9931', arquivo: 'faturamento_unimed_outubro.xml', tipo: 'TISS 3.05', status: 'retrying', inicio: 'Hoje 12:30', duracao: '25s (retry 1)', tentativas: 2, worker: 'worker-node-01' },
  { id: 'JOB-9932', arquivo: 'recurso_bradesco_set.xml', tipo: 'TISS 3.05', status: 'completed', inicio: 'Hoje 12:15', duracao: '1m 05s', tentativas: 1, worker: 'worker-node-04' },
  { id: 'JOB-9933', arquivo: 'auditoria_sulamerica.xml', tipo: 'TISS 3.06', status: 'completed', inicio: 'Hoje 12:00', duracao: '40s', tentativas: 1, worker: 'worker-node-02' },
  { id: 'JOB-9934', arquivo: 'lote_hapvida_set.xml', tipo: 'TISS 3.04', status: 'queued', inicio: '-', duracao: '-', tentativas: 0, worker: '-' },
  { id: 'JOB-9935', arquivo: 'integracao_cassi_out.xml', tipo: 'TISS 3.05', status: 'completed', inicio: 'Hoje 11:45', duracao: '35s', tentativas: 1, worker: 'worker-node-03' },
  { id: 'JOB-9936', arquivo: 'faturamento_amil_out.xml', tipo: 'TISS 3.05', status: 'completed', inicio: 'Hoje 11:30', duracao: '48s', tentativas: 1, worker: 'worker-node-01' },
  { id: 'JOB-9937', arquivo: 'recurso_porto_out.xml', tipo: 'TISS 3.05', status: 'failed', inicio: 'Hoje 11:15', duracao: '15s', tentativas: 1, worker: 'worker-node-04' },
];
