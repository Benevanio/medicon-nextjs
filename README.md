# MediCon - Gestão Inteligente de Glosas, Auditoria e Integrações Hospitalares

**MediCon** é uma aplicação SaaS enterprise para gestão completa de glosas, auditoria e integrações hospitalares.

## Stack Tecnológico

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Estilização
- **Recharts** - Gráficos e visualizações
- **React Hook Form** - Gerenciamento de formulários
- **Lucide React** - Ícones
- **Zod** - Validação de dados

## Estrutura do Projeto

```
medicon-nextjs/
├── app/                      # Next.js App Router
│   ├── (dashboard)/          # Layout group com sidebar
│   │   ├── dashboard/
│   │   ├── contas/
│   │   ├── glosas/
│   │   ├── xml/
│   │   ├── operadoras/
│   │   ├── integracoes/
│   │   ├── relatorios/
│   │   ├── auditoria/
│   │   ├── usuarios/
│   │   └── configuracoes/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/               # Componentes reutilizáveis
│   ├── sidebar.tsx
│   ├── header.tsx
│   ├── card.tsx
│   └── status-badge.tsx
├── features/                 # Componentes específicos de features
├── lib/                      # Utilitários
│   └── utils.ts
├── mock/                     # Dados mockados
│   ├── dashboard.ts
│   ├── contas.ts
│   ├── glosas.ts
│   ├── xml-jobs.ts
│   ├── operadoras.ts
│   ├── integracoes.ts
│   ├── auditoria.ts
│   └── usuarios.ts
├── types/                    # Definições TypeScript
│   └── index.ts
└── public/                   # Arquivos estáticos
```

## Funcionalidades

### Dashboard
- KPIs: Contas Processadas, Valor Faturado, Valor Glosado, Recuperado, Taxa de Recuperação, Pendentes
- Gráficos: Evolução de glosas, glosas por operadora, motivos das glosas, status de processamento
- Tabela de glosas recentes
- Filtros por período e hospital

### Contas Médicas
- Tabela completa com 30+ contas
- Filtros: busca, operadora, status, período
- Paginação
- Statusos: Paga, Parcial, Glosada, Contestada, Pendente

### Glosas
- 40+ glosas com detalhes completos
- Motivos, valores, status e auditor responsável
- Filtros avançados e busca
- Statusos: Pendente, Em Análise, Recuperada, Rejeitada, Processando, Contestada

### XML / Documentos
- Upload mockado com drag & drop visual
- 15+ jobs de processamento
- Statusos: queued, processing, completed, failed, retrying
- Simula processamento com barra de progresso

### Operadoras
- 8 operadoras maiores do Brasil
- Cards com métricas: status, taxa sucesso, latência, arquivos processados, erros
- Última sincronização
- Botão para configurar integração

### Integrações
- 10 integrações técnicas
- Protocolos: TISS, SOAP/WSDL, REST
- Métricas: latência, disponibilidade, requests, erros, retries
- Gráfico de requisições e erros

### Relatórios
- 10 relatórios gerados
- Tipos: Glosas, Financeiro, Recuperação, Operadoras, Auditoria, Processamento
- Gerador de relatórios com filtros
- Download em XLSX, PDF, CSV

### Auditoria
- 30 eventos de auditoria completos
- Logs de todas as ações do sistema
- Filtros: período, usuário, módulo, resultado
- 50+ eventos disponíveis

### Usuários
- 15 usuários cadastrados
- Perfis: Administrador, Auditor, Gestor, Operador, Visualizador
- CRUD mockado
- Filtros e busca

### Configurações
- **Organização**: Nome, CNPJ, endereço, unidade
- **Preferências**: Idioma, timezone, moeda, paginação
- **Segurança**: 2FA, timeout de sessão
- **Notificações**: Alertas e preferências de e-mail

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Credenciais Mockadas

Todos os dados são mockados localmente. Não há autenticação real.

**Usuário padrão:**
- Nome: Juliana Souza
- E-mail: juliana.souza@hospital.com
- Perfil: Auditor

## Dados Disponíveis

- **30+ Contas Médicas**
- **40+ Glosas**
- **15+ XML Jobs**
- **8 Operadoras**
- **10 Integrações**
- **10+ Relatórios**
- **30+ Eventos de Auditoria**
- **15 Usuários**

## Recursos Implementados

✅ Dashboard com KPIs e gráficos
✅ Gestão de contas médicas
✅ Gestão de glosas
✅ Processamento de XML
✅ Integração com operadoras
✅ Monitoria de integrações técnicas
✅ Geração de relatórios
✅ Auditoria completa
✅ Gestão de usuários
✅ Configurações da aplicação
✅ Sidebar com navegação
✅ Header com busca global
✅ Status badges
✅ Filtros e paginação
✅ Responsivo e mobile-friendly
✅ Dark mode ready

## Próximos Passos

Para conectar com o backend NestJS:

1. Substituir dados mockados por chamadas API em `lib/` ou criar `hooks/`
2. Implementar autenticação real
3. Adicionar upload real de arquivos
4. Implementar websockets para atualizações em tempo real
5. Adicionar tratamento de erros e loading states mais elaborados
6. Integrar com APIs das operadoras

## Notas

- Todos os dados são MOCKADOS localmente
- Sem dependências externas pesadas
- Build otimizado para produção
- TypeScript strict mode ativado
- Tailwind CSS com custom config
- Pronto para produção com `npm run build`

## Licença

Propriedade do Hospital São Lucas
