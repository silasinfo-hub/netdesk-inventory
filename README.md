<div align="center">
  <h1>NetDesk IT Inventory</h1>
  <p><strong>Plataforma web fullstack para inventário de ativos de TI, histórico de manutenções e gestão de chamados internos.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />
    <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker" />
    <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License MIT" />
  </p>
</div>

---

## 📑 Índice
- [Sobre o Projeto](#-sobre-o-projeto)
- [Principais Funcionalidades](#-principais-funcionalidades)
- [Arquitetura](#-arquitetura)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Principais Endpoints da API](#-principais-endpoints-da-api)
- [Stack Tecnológica](#-stack-tecnológica)
- [Setup Local](#-setup-local)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)
- [Testes](#-testes)
- [Roadmap](#-roadmap)
- [Licença](#-licença)

---

## 💡 Sobre o Projeto

O **NetDesk IT Inventory** nasceu da rotina real de suporte técnico e administração de infraestrutura: centralizar em um único lugar onde está cada equipamento (computadores, impressoras, switches, monitores), quem está utilizando, qual o histórico de manutenções e quais chamados estão abertos para aquele ativo.

Em vez de planilhas espalhadas, o sistema oferece uma **API REST estruturada** com controle de acesso por perfil e um **painel web responsivo** para acompanhamento em tempo real.

---

## ✨ Principais Funcionalidades

- [x] **Autenticação e controle de acesso (JWT / RBAC):** perfis `ADMIN`, `TECH` e `VIEWER`
- [x] **Gestão de ativos:** cadastro completo com patrimônio, número de série, setor, responsável e status (`IN_USE`, `AVAILABLE`, `MAINTENANCE`, `RETIRED`)
- [x] **Histórico de manutenções:** registro de reparos, upgrades, peças trocadas e técnico responsável
- [x] **Abertura e acompanhamento de chamados:** vínculo direto entre ticket e ativo, com prioridade e mudança de status
- [x] **Dashboard em tempo real:** indicadores de ativos por status, chamados abertos e equipamentos em manutenção
- [x] **Busca e filtros avançados:** pesquisa por patrimônio, série, IP, setor ou responsável
- [ ] **Exportação de relatórios em CSV/PDF** (em desenvolvimento)
- [ ] **Geração de QR Code por ativo** para leitura rápida em campo (planejado)

---

## 🏗️ Arquitetura

O projeto segue uma arquitetura desacoplada em camadas (**Monorepo simples** com `backend` e `frontend`), containerizada via Docker Compose:

- **Frontend (`React + TypeScript`):** SPA responsável pela interface, dashboards, formulários validados e consumo da API REST via `Authorization: Bearer <token>`.
- **Backend (`Node.js + TypeScript`):** API REST dividida em **Routes → Controllers → Services → Repositories**, garantindo regras de negócio isoladas, validação de entrada com Zod e tratamento centralizado de erros.
- **Banco de Dados (`PostgreSQL`):** persistência relacional com migrations versionadas (Prisma ORM) para garantir integridade entre usuários, ativos, chamados e logs de manutenção.
- **Segurança & Auditoria:** senhas criptografadas com `bcrypt`, tokens JWT com expiração curta e registro de quem criou ou alterou cada ativo.

---

## 📁 Estrutura de Pastas

```text
netdesk-inventory/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma        # Modelagem do banco de dados
│   │   └── migrations/          # Migrations versionadas
│   ├── src/
│   │   ├── config/              # Env e conexão com banco
│   │   ├── controllers/         # Camada HTTP (request/response)
│   │   ├── services/            # Regras de negócio
│   │   ├── repositories/        # Acesso a dados via Prisma
│   │   ├── middlewares/         # Auth JWT, RBAC e error handler
│   │   ├── routes/              # Definição dos endpoints REST
│   │   └── server.ts            # Entry point da API
│   └── tests/                   # Testes unitários e de integração
├── frontend/
│   ├── src/
│   │   ├── components/          # Componentes reutilizáveis de UI
│   │   ├── pages/               # Login, Dashboard, Assets, Tickets
│   │   ├── services/            # Cliente HTTP (Axios/Fetch)
│   │   ├── contexts/            # Contexto de autenticação
│   │   └── App.tsx
│   └── vite.config.ts
├── docs/
│   └── preview.png              # Print do dashboard
├── .env.example                 # Modelo de variáveis de ambiente
├── docker-compose.yml           # Orquestração API + Web + PostgreSQL
└── README.md
```

---
## 🔌 Principais Endpoints da API

Base local: `http://localhost:3333`

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/health` | Healthcheck do serviço |
| `POST` | `/api/v1/auth/login` | Autenticação com e-mail e senha, retorna JWT |
| `GET` | `/api/v1/assets` | Lista ativos, com filtros opcionais `status` e `search` |
| `POST` | `/api/v1/assets` | Cadastra um novo ativo |

Exemplo de login:

```bash
curl -X POST http://localhost:3333/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@empresa.local","password":"sua-senha"}'
```

---

## 🧰 Stack Tecnológica

- **Frontend:** React 18, TypeScript e Vite
- **Backend:** Node.js 20, Express, TypeScript, Zod, JWT e bcryptjs
- **Banco de dados:** PostgreSQL 16 com Prisma ORM
- **Infraestrutura:** Docker e Docker Compose

---

## 🚀 Setup Local

Pré-requisitos: Docker e Docker Compose instalados.

```bash
git clone https://github.com/silasinfo-hub/netdesk-inventory.git
cd netdesk-inventory
cp .env.example .env
docker compose up --build
```

Serviços locais:

- Frontend: `http://localhost:5173`
- API: `http://localhost:3333`
- Healthcheck: `http://localhost:3333/health`
- PostgreSQL: `localhost:5432`

Na subida, o backend aplica as migrations do Prisma antes de iniciar a API.

---

## 🔐 Variáveis de Ambiente

Copie `.env.example` para `.env` e ajuste os valores:

| Variável | Descrição |
| :--- | :--- |
| `PORT` | Porta da API (padrão `3333`) |
| `POSTGRES_USER` | Usuário do PostgreSQL |
| `POSTGRES_PASSWORD` | Senha do PostgreSQL |
| `POSTGRES_DB` | Nome do banco de dados |
| `DATABASE_URL` | URL de conexão usada pelo Prisma |
| `JWT_SECRET` | Chave de assinatura dos tokens JWT — troque em produção |
| `JWT_EXPIRES_IN` | Tempo de expiração do token |
| `VITE_API_URL` | URL base da API consumida pelo frontend |

> Nunca versione o arquivo `.env` real. Ele já está listado no `.gitignore`.

---

## 🧪 Testes

A estrutura prevê testes unitários e de integração do backend em
`backend/tests/`. A cobertura automatizada ainda está em evolução; por
enquanto, valide a subida local pelo endpoint `/health` e pelo fluxo de
login e listagem de ativos.

---

## 🗺️ Roadmap

- [ ] Exportação de relatórios em CSV/PDF
- [ ] Geração de QR Code por ativo para leitura rápida em campo
- [ ] Ampliar a cobertura de testes automatizados

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).
