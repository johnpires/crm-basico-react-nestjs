# CRM Básico: Clientes, Pipeline de Vendas e Relatórios com React + NestJS

![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-10-e0234e?logo=nestjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-316192?logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=white)

Projeto prático do curso **CRM Básico** da [DestinoDev](https://destinodev.com/cursos/crm-basico-react-nestjs).

Um CRM (Customer Relationship Management) completo com frontend React e backend NestJS. Gerencie clientes, visualize o pipeline de vendas em um board Kanban com drag-and-drop, registre atividades e gere relatórios em PDF.

## Funcionalidades

- **Autenticação JWT** — login seguro com proteção de rotas
- **Gerenciamento de Clientes** — CRUD completo com busca e paginação
- **Pipeline Kanban** — drag-and-drop entre estágios: Lead → Contato → Proposta → Negociação → Fechado
- **Histórico de Atividades** — registro de ligações, emails, reuniões e notas por cliente
- **Dashboard** — KPIs com total de clientes, negócios abertos e receita do mês
- **Gráficos** — evolução de negócios por mês (últimos 6 meses)
- **Relatórios PDF** — clientes e pipeline exportados via PDFKit
- **Exportação CSV** — dados de clientes e negócios para Excel

## Tecnologias

### Backend
- **NestJS 10** — framework Node.js com TypeScript
- **PostgreSQL 15** + **TypeORM** — banco de dados relacional com ORM
- **JWT** + **Passport** — autenticação stateless
- **PDFKit** — geração de relatórios em PDF
- **Swagger** — documentação automática da API

### Frontend
- **React 18** + **TypeScript** + **Vite**
- **TanStack Query (React Query)** — cache e sincronização de dados
- **@dnd-kit** — drag-and-drop acessível e performático
- **Recharts** — gráficos interativos
- **Tailwind CSS** — estilização utility-first
- **React Hook Form** — formulários com validação
- **Axios** — cliente HTTP

## Pré-requisitos

- Node.js 18+
- npm 9+
- PostgreSQL 15+

## Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/crm-basico-react-nestjs.git
cd crm-basico-react-nestjs
```

### 2. Configure o banco de dados

```bash
psql -U postgres
CREATE DATABASE crm_db;
CREATE USER crm_user WITH ENCRYPTED PASSWORD 'crm_password';
GRANT ALL PRIVILEGES ON DATABASE crm_db TO crm_user;
\q
```

### 3. Configure e inicie o backend

```bash
cd backend
cp .env.example .env
# Edite o .env com suas credenciais
npm install
npm run start:dev
# API disponível em http://localhost:3000
# Docs Swagger: http://localhost:3000/api/docs
```

### 4. Configure e inicie o frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
# App disponível em http://localhost:5173
```

## Variáveis de Ambiente

### Backend (`backend/.env`)

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=crm_user
DB_PASSWORD=crm_password
DB_NAME=crm_db

JWT_SECRET=sua-chave-secreta-muito-longa-aqui
JWT_EXPIRES_IN=7d

PORT=3000
FRONTEND_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:3000
```

## Estrutura do Projeto

```
crm-basico-react-nestjs/
├── backend/
│   ├── src/
│   │   ├── auth/           ← JWT auth, guards, estratégias
│   │   ├── users/          ← entidade e serviço de usuários
│   │   ├── clients/        ← CRUD de clientes
│   │   ├── deals/          ← pipeline de negócios
│   │   ├── activities/     ← histórico de atividades
│   │   ├── dashboard/      ← KPIs e estatísticas
│   │   ├── reports/        ← PDF e CSV
│   │   └── main.ts
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/            ← hooks React Query + Axios
    │   ├── components/
    │   │   ├── layout/     ← Sidebar, Header, Layout
    │   │   ├── ui/         ← KpiCard, LoadingSpinner, etc.
    │   │   ├── clients/    ← ClientFormModal
    │   │   ├── activities/ ← ActivityForm
    │   │   └── pipeline/   ← KanbanColumn, DealCard, DealModal
    │   ├── pages/          ← Login, Dashboard, Clients, Pipeline, Reports
    │   ├── hooks/          ← useAuth
    │   └── types/          ← tipos TypeScript globais
    ├── .env.example
    └── package.json
```

## Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | /auth/register | Criar conta |
| POST | /auth/login | Login |
| GET | /users/profile | Perfil do usuário logado |
| GET/POST | /clients | Listar / criar clientes |
| GET/PATCH/DELETE | /clients/:id | Detalhe / editar / remover |
| GET/POST | /deals | Listar / criar negócios |
| GET | /deals/pipeline | Negócios agrupados por estágio |
| PATCH | /deals/:id/stage | Mover negócio de estágio |
| POST | /activities | Registrar atividade |
| GET | /activities/client/:id | Atividades por cliente |
| GET | /dashboard/stats | KPIs e estatísticas |
| GET | /dashboard/deals-evolution | Evolução por mês (6 meses) |
| GET | /reports/clients/pdf | Relatório de clientes em PDF |
| GET | /reports/pipeline/pdf | Relatório do pipeline em PDF |
| GET | /reports/clients/csv | Exportar clientes em CSV |
| GET | /reports/deals/csv | Exportar negócios em CSV |

## Deploy

- **Backend**: [Railway](https://railway.app) — suporta Node.js + PostgreSQL
- **Frontend**: [Vercel](https://vercel.com) — deploy automático via Git

## Curso Completo

Acesse o curso com todos os módulos e aulas passo a passo:

🎓 [https://destinodev.com/cursos/crm-basico-react-nestjs](https://destinodev.com/cursos/crm-basico-react-nestjs)
