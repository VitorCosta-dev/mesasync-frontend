# MesaSync

Repositório com o frontend React/Vite na raiz e a API Node/Express em `backend/`.

## Requisitos

- Node.js
- PostgreSQL com o banco e as tabelas usados pela API

## Frontend

Na raiz do repositório:

```bash
npm install
npm run dev
```

O Vite mostra no terminal o endereço local do frontend. A URL da API pode ser configurada no `.env` da raiz usando `.env.example` como modelo; por padrão, o front chama `http://localhost:4000`.

## API

Configure as variáveis de conexão com o PostgreSQL:

```powershell
Copy-Item backend\.env.example backend\.env
```

Edite `backend\.env` com os dados do seu banco e defina um valor aleatório e privado para `JWT_SECRET`. Depois instale as dependências e inicie a API:

```bash
npm --prefix backend install
npm run dev:backend
```

A API inicia na porta `4000` por padrão. O endpoint `GET /health` verifica se o servidor está ativo. Para iniciar sem modo de desenvolvimento, use `npm run start:backend`.

O repositório contém a configuração de conexão com PostgreSQL, mas não inclui o banco, os dados ou scripts de criação das tabelas; a API espera um banco já preparado.

O login usa `login_usuario` e `senha_usuario`; depois de autenticar, o front envia o token JWT nas chamadas à API. As rotas de produtos, comandas, mesas, itens de pedido e usuários exigem autenticação. As telas de ementa e histórico consomem `GET /produtos` e `GET /comandas`.
