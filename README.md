# Lista de Tarefas (Next.js 15 + TypeScript + Jest)

Aplicação de gerenciamento de tarefas desenvolvida com Next.js 15 (App Router), React, TypeScript e Tailwind CSS, com testes unitários e de integração utilizando Jest e React Testing Library.

## Funcionalidades

- Listagem de tarefas carregada pelo Server Component (`src/app/page.tsx`)
- Adição de novas tarefas com validação de campo vazio (`NovaTarefa`)
- Marcação de tarefas como concluídas e remoção de tarefas concluídas (`GerenciadordeTarefas`)
- Contagem dinâmica do total de tarefas via hook customizado (`useContadorDeTarefas`)

## Estrutura do Projeto

```text
src/
└── app/
    ├── components/
    │   ├── GerenciadordeTarefas.tsx
    │   ├── NovaTarefa.tsx
    │   └── NovaTarefa.test.tsx
    ├── data/
    │   └── tarefasIniciais.ts
    ├── hooks/
    │   ├── useContadorDeTarefas.ts
    │   └── useContadorDeTarefas.test.ts
    ├── types/
    │   └── task.ts
    ├── page.tsx
    └── page.test.tsx
```
## CI/CD e Deploy

Este projeto conta com uma pipeline de integração e entrega contínua (CI/CD) configurada com **GitHub Actions** no arquivo `.github/workflows/master.yml`, disparada em `push` e `pull_request` na branch `master`.

O fluxo executa duas etapas:

- **CI (`ci`):** instala as dependências (`npm ci`), valida o código com ESLint (`npm run lint`), roda os testes com Jest (`npm test -- --runInBand`) e gera o build de produção (`npm run build`).
- **Deploy (`deploy`):** quando o job de CI é aprovado em um `push` na `master`, publica automaticamente a aplicação na **Vercel** utilizando os secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID`.
### Aplicação em produção

[https://lista-de-tarefas-rho-rosy.vercel.app](https://lista-de-tarefas-rho-rosy.vercel.app)
## Como Instalar e Executar

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse `http://localhost:3000` no navegador.

Execute os testes:

```bash
npm test
```

Gere o build de produção:

```bash
npm run build
```
