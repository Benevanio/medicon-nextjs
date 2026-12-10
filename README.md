# MediCon — Gestão de Glosas, Auditoria e Integrações Hospitalares

![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-8884D8?style=for-the-badge&logo=chartdotjs&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)

> **Front-end em Next.js para gestão de glosas, auditoria e integrações hospitalares.** Todos os dados exibidos são **mockados localmente** — não há backend, banco de dados nem autenticação real neste repositório.

## Sobre o projeto

O **MediCon** é uma aplicação web que simula o painel de gestão de contas médicas de um hospital: acompanhamento de glosas (valores recusados ou contestados pelas operadoras de saúde), auditoria de eventos, processamento de arquivos XML, monitoramento de operadoras e integrações técnicas (TISS, SOAP/WSDL e REST).

É um projeto de **demonstração/protótipo do front-end**: as telas, os KPIs e os fluxos estão implementados com dados de exemplo definidos em `mock/`, prontos para serem ligados a um backend no futuro (o README original prevê um backend NestJS).

## Funcionalidades

- **Dashboard** — KPIs (contas processadas, valor faturado, valor glosado, valor recuperado, taxa de recuperação e pendências), gráficos de evolução de glosas e tabela de glosas recentes, com filtros por período e hospital.
- **Contas médicas** — tabela com 30+ contas, filtros por busca, operadora, status e período, e paginação. Status: Paga, Parcial, Glosada, Contestada e Pendente.
- **Glosas** — 40+ glosas com motivo, valor, status e auditor responsável, filtros avançados e busca.
- **XML / Documentos** — upload simulado (drag & drop visual) e 15+ jobs de processamento com barra de progresso (queued, processing, completed, failed, retrying).
- **Operadoras** — 8 operadoras com métricas de status, taxa de sucesso, latência, arquivos processados e erros, e data da última sincronização.
- **Integrações** — 10 integrações técnicas (TISS, SOAP/WSDL, REST) com latência, disponibilidade, requisições, erros e retries.
- **Relatórios** — 10 relatórios (glosas, financeiro, recuperação, operadoras, auditoria, processamento) com gerador por filtros.
- **Auditoria** — 30+ eventos registrados, com filtros por período, usuário, módulo e resultado.
- **Usuários** — 15 usuários com perfis (Administrador, Auditor, Gestor, Operador, Visualizador) e CRUD simulado.
- **Configurações** — dados da organização, preferências (idioma, timezone, moeda, paginação), segurança (2FA, timeout de sessão) e notificações.
- Layout com sidebar, header com busca global, status badges, filtros, paginação e design responsivo.

## Tecnologias

| Tecnologia | Versão | Uso |
| --- | --- | --- |
| Next.js (App Router) | 14.1.0 | Framework React |
| React / React DOM | 18.3.1 | Interface |
| TypeScript | 5.3.3 | Tipagem (strict mode) |
| Tailwind CSS | 3.4.1 | Estilização |
| Recharts | 2.10.3 | Gráficos e visualizações |
| React Hook Form | 7.50.0 | Formulários |
| Zod | 3.22.4 | Validação de dados |
| Lucide React | 0.292.0 | Ícones |
| ESLint | 8.55.0 | Lint |

## Como rodar

### Pré-requisitos

- Node.js (versão LTS) e npm

### Instalação e execução

```bash
git clone https://github.com/Benevanio/medicon-nextjs.git
cd medicon-nextjs
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Outros comandos

```bash
npm run build   # build de produção
npm start       # serve o build de produção
npm run lint    # lint com ESLint
```

> Detalhes de deploy estão em [`DEPLOYMENT.md`](DEPLOYMENT.md).

## Dados de demonstração

Todos os dados são mockados localmente, em `mock/` — não há autenticação real nem chamadas a APIs externas.

**Usuário padrão exibido na interface:**

- Nome: Juliana Souza
- E-mail: juliana.souza@hospital.com
- Perfil: Auditor

## Estrutura do projeto

```
medicon-nextjs/
├── app/                      # Next.js App Router
│   ├── (dashboard)/          # Grupo de layout com sidebar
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
├── components/               # Componentes reutilizáveis (sidebar, header, card, status-badge)
├── features/                 # Componentes específicos de cada funcionalidade
├── lib/                      # Utilitários
├── mock/                     # Dados mockados (dashboard, contas, glosas, xml-jobs, operadoras, integracoes, auditoria, usuarios)
├── types/                    # Definições TypeScript
├── public/                   # Arquivos estáticos
└── DEPLOYMENT.md             # Instruções de deploy
```

## Próximos passos

Para ligar o front-end a um backend real, conforme previsto no projeto:

1. Substituir os dados mockados por chamadas de API (em `lib/` ou em um diretório `hooks/`).
2. Implementar autenticação real.
3. Implementar upload real de arquivos.
4. Adicionar WebSockets para atualizações em tempo real.
5. Integrar com as APIs das operadoras.

## Como contribuir

1. Faça um fork do projeto.
2. Crie uma branch para sua alteração (`git checkout -b feature/nova-feature`).
3. Faça commit das mudanças (`git commit -m 'Adiciona nova feature'`).
4. Envie para a branch (`git push origin feature/nova-feature`).
5. Abra um Pull Request.

## Licença

O README original do repositório indica o projeto como "Propriedade do Hospital São Lucas". Não há arquivo de licença (`LICENSE`) no repositório — a licença formal não pôde ser confirmada.

---

Repositório: [github.com/Benevanio/medicon-nextjs](https://github.com/Benevanio/medicon-nextjs)
