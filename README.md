# Desafio Prático Bahtech

Aplicação de cadastro de clientes em tela única, com frontend React + TypeScript e API Java Spring Boot + PostgreSQL.

## Requisitos locais

- Node.js e npm
- Java 25
- Maven 3.9+
- PostgreSQL

## Banco de dados

Crie um banco chamado `bahtech` no PostgreSQL e execute o script [`database/schema.sql`](database/schema.sql) nele. A aplicação valida o esquema existente ao iniciar e não cria nem altera tabelas automaticamente.

As credenciais padrão da API são `postgres` / `postgres`. Para usar outras credenciais, defina `DB_URL`, `DB_USERNAME` e `DB_PASSWORD` no ambiente.

## Iniciar a API

```powershell
cd bahtech-api
mvn spring-boot:run
```

A API fica disponível em `http://localhost:8080`.

## Iniciar o frontend

```powershell
cd bahtech-front
npm install
npm run dev
```

O Vite inicia em `http://localhost:5173`. A URL padrão da API é `http://localhost:8080/api`; personalize-a com `VITE_API_URL` se necessário.

## Endpoints

| Método | Caminho | Ação |
| --- | --- | --- |
| GET | `/api/clients` | Lista clientes ativos e inativos |
| POST | `/api/clients` | Cadastra cliente |
| PUT | `/api/clients/{id}` | Edita cliente |
| PATCH | `/api/clients/{id}/deactivate` | Inativa cliente sem apagar seus dados |

Os campos enviados e retornados pela API usam camelCase em inglês (`name`, `postalCode`, `active`). A entidade faz o mapeamento para as colunas em português da tabela `clientes`.
