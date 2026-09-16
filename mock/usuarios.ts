import type { Usuario, Relatorio } from '@/types';

export const usuarios: Usuario[] = [
  { id: 'U-001', nome: 'Juliana Souza', email: 'juliana.souza@hospital.com', perfil: 'Auditor', organizacao: 'Hospital São Lucas', status: 'Ativo', ultimoAcesso: '2026-09-15 15:30:00' },
  { id: 'U-002', nome: 'Carlos Mendes', email: 'carlos.mendes@hospital.com', perfil: 'Gestor', organizacao: 'Hospital São Lucas', status: 'Ativo', ultimoAcesso: '2026-09-15 14:45:00' },
  { id: 'U-003', nome: 'Ana Paula Silva', email: 'ana.paula@hospital.com', perfil: 'Auditor', organizacao: 'Hospital São Lucas', status: 'Ativo', ultimoAcesso: '2026-09-15 13:20:00' },
  { id: 'U-004', nome: 'Marcos Torres', email: 'marcos.torres@hospital.com', perfil: 'Administrador', organizacao: 'Hospital São Lucas', status: 'Ativo', ultimoAcesso: '2026-09-15 16:00:00' },
  { id: 'U-005', nome: 'Maria Oliveira', email: 'maria.oliveira@hospital.com', perfil: 'Operador', organizacao: 'Hospital São Lucas', status: 'Ativo', ultimoAcesso: '2026-09-15 12:15:00' },
  { id: 'U-006', nome: 'José Silva', email: 'jose.silva@hospital.com', perfil: 'Visualizador', organizacao: 'Hospital Albert Einstein', status: 'Ativo', ultimoAcesso: '2026-09-14 18:30:00' },
  { id: 'U-007', nome: 'Patricia Costa', email: 'patricia.costa@hospital.com', perfil: 'Operador', organizacao: 'Hospital Sírio-Libanês', status: 'Ativo', ultimoAcesso: '2026-09-15 11:00:00' },
  { id: 'U-008', nome: 'Roberto Gomes', email: 'roberto.gomes@hospital.com', perfil: 'Auditor', organizacao: 'Hospital Oswaldo Cruz', status: 'Inativo', ultimoAcesso: '2026-09-10 09:30:00' },
  { id: 'U-009', nome: 'Fernanda Ribeiro', email: 'fernanda.ribeiro@hospital.com', perfil: 'Gestor', organizacao: 'Hospital São Camilo', status: 'Ativo', ultimoAcesso: '2026-09-15 14:00:00' },
  { id: 'U-010', nome: 'Diego Ferreira', email: 'diego.ferreira@hospital.com', perfil: 'Visualizador', organizacao: 'Hospital Beneficência Portuguesa', status: 'Ativo', ultimoAcesso: '2026-09-15 10:30:00' },
  { id: 'U-011', nome: 'Beatriz Alves', email: 'beatriz.alves@hospital.com', perfil: 'Operador', organizacao: 'Hospital German Tricare', status: 'Ativo', ultimoAcesso: '2026-09-15 09:45:00' },
  { id: 'U-012', nome: 'Eduardo Santos', email: 'eduardo.santos@hospital.com', perfil: 'Administrador', organizacao: 'Hospital Santa Joana', status: 'Ativo', ultimoAcesso: '2026-09-15 16:15:00' },
  { id: 'U-013', nome: 'Cristina Martins', email: 'cristina.martins@hospital.com', perfil: 'Auditor', organizacao: 'Hospital Anchieta', status: 'Ativo', ultimoAcesso: '2026-09-14 15:20:00' },
  { id: 'U-014', nome: 'Victor Rocha', email: 'victor.rocha@hospital.com', perfil: 'Operador', organizacao: 'Hospital Israelita Albert Einstein', status: 'Ativo', ultimoAcesso: '2026-09-15 08:30:00' },
  { id: 'U-015', nome: 'Alessandra Neves', email: 'alessandra.neves@hospital.com', perfil: 'Visualizador', organizacao: 'Hospital São Lucas', status: 'Inativo', ultimoAcesso: '2026-09-05 14:00:00' },
];

export const relatorios: Relatorio[] = [
  { id: 'REL-001', tipo: 'Glosas', periodo: 'Setembro 2026', dataGeracao: '2026-09-15 14:30:00', status: 'Gerado', linhas: 2345 },
  { id: 'REL-002', tipo: 'Financeiro', periodo: 'Setembro 2026', dataGeracao: '2026-09-15 13:45:00', status: 'Gerado', linhas: 1890 },
  { id: 'REL-003', tipo: 'Recuperação', periodo: 'Agosto-Setembro 2026', dataGeracao: '2026-09-15 12:00:00', status: 'Gerado', linhas: 567 },
  { id: 'REL-004', tipo: 'Operadoras', periodo: 'Setembro 2026', dataGeracao: '2026-09-15 11:30:00', status: 'Gerado', linhas: 234 },
  { id: 'REL-005', tipo: 'Auditoria', periodo: 'Setembro 2026', dataGeracao: '2026-09-15 10:15:00', status: 'Gerado', linhas: 3456 },
  { id: 'REL-006', tipo: 'Processamento', periodo: 'Setembro 2026', dataGeracao: '2026-09-15 09:00:00', status: 'Gerado', linhas: 789 },
  { id: 'REL-007', tipo: 'Glosas', periodo: 'Agosto 2026', dataGeracao: '2026-09-10 15:45:00', status: 'Gerado', linhas: 2012 },
  { id: 'REL-008', tipo: 'Financeiro', periodo: 'Agosto 2026', dataGeracao: '2026-09-10 14:20:00', status: 'Gerado', linhas: 1756 },
  { id: 'REL-009', tipo: 'Recuperação', periodo: 'Julho-Agosto 2026', dataGeracao: '2026-09-10 13:00:00', status: 'Gerado', linhas: 456 },
  { id: 'REL-010', tipo: 'Operadoras', periodo: 'Agosto 2026', dataGeracao: '2026-09-10 12:30:00', status: 'Gerado', linhas: 234 },
];
