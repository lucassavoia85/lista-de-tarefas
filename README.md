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