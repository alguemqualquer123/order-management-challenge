Olá — me chamo Vini, aqui explico de forma direta como o sistema funciona, o que foi usado, e como testar/avaliar rapidamente.

---

## Resumo rápido ✅
- Projeto de **Gerenciamento de Pedidos** (backend).
- Implementado em **Node.js** + **TypeScript** + **Express**.
- Persistência com **MongoDB** via **Mongoose** (usa `mongodb-memory-server` como fallback para dev/tests).
- Autenticação com **JWT** e senhas armazenadas com **bcrypt**.
- Testes unitários com **Vitest**.
- Arquitetura orientada a **Controllers → Services → Repositories** (SIMPLIFICADA, SOLID-friendly).

---

## O que está implementado (funcionalidades) ✔️
- **Autenticação**
  - `POST /auth/register` — registra usuário (valida email, hash de senha), retorna **mensagem de sucesso**.
  - `POST /auth/login` — retorna JWT.
- **Pedidos (Orders)**
  - `POST /orders` — cria pedido; valida:
    - Existe pelo menos 1 serviço.
    - Valores dos serviços são numéricos e não-negativos.
    - Total do pedido > 0.
    - Defaults: `state = CREATED`, `status = ACTIVE`.
  - `GET /orders` — listagem com paginação e filtro por `state`.
  - `PATCH /orders/:id/advance` — avança estado **somente** em ordem: `CREATED` → `ANALYSIS` → `COMPLETED`.
  - `DELETE /orders/:id` — soft delete (marca `status = DELETED`).
- **Autorização**: somente o dono do pedido pode avançar ou deletar o pedido.

---

## Decisões técnicas & porquês 🔧
- **TypeScript**: segurança de tipos e manutenção.
- **Mongoose**: escolha para simplicidade com Mongo (o desafio originalmente usava Mongoose como opção).
- **DI simples** (`src/container.ts`) para separar dependências e facilitar testes.
- **Estrutura**: Controllers (HTTP) → Services (negócio) → Repositories (persistência) para respeitar SRP e facilitar testes isolados.
- **Erros**: `src/errors/AppError.ts` com mapeamento dos erros do banco e respostas sanitizadas (não expondo `stack`).
- **Docker**: removido do repositório por escolha de escopo (execução local + in-memory DB para testes).

---

## Como rodar localmente (rápido) ▶️
1. Copie `.env.example` para `.env` e ajuste se desejar.
2. Instale dependências:

```bash
npm install
```

3. Rode o seed (cria um user e um pedido de exemplo):

```bash
npm run seed
```

4. Inicie em modo desenvolvimento:

```bash
npm run dev
```

5. Rode os testes unitários:

```bash
npm run test
```

> Observação: se não houver Mongo local ele sobe um Mongo em memória automaticamente para seed/testes.

---

## Endpoints principais (resumo) 📋
- `POST /auth/register` — Register (body: `{ email, password }`)
- `POST /auth/login` — Login (body: `{ email, password }`) → response `{ token }`
- `POST /orders` — Criar (autenticado)
- `GET /orders` — Listar (autenticado) com `?page=&limit=&state=`
- `PATCH /orders/:id/advance` — Avançar estado (autenticado + dono)
- `DELETE /orders/:id` — Soft delete (autenticado + dono)

Veja `examples/requests.http` para requests prontos (casos de sucesso e erros).

---

## Testes e qualidade 🧪
- Testes unitários cobrem lógica de transição de estado e validações importantes. Rodar com `npm run test`.

---

## Observações finais / Avaliação 📌
- Código organizado para fácil leitura e manutenção; responsabilidades separadas (bom para escalabilidade).
- Tratamento de erros centralizado e mensagens sanitizadas para API. 
- Se for avaliar, foque em:
  - Validações (cadastro, criação de orders)
  - Fluxo de estados (testes que impedem saltos ou retrocessos)
  - Autorização (um usuário não deve alterar pedidos de outro)

---

Forneci também uma collection para Postman na pasta `examples/postman_collection.json`.

Obrigado pela oportunidade — fico à disposição para quaisquer dúvidas sobre a implementação.