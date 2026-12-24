# Escudo Phishing

Aplicação web de conscientização sobre ataques de phishing do **Projeto Escudo (IFMG Campus Sabará)**.

A página simula o acesso a uma isca de rede Wi-Fi pública, alerta o visitante de que ele abriu um link de phishing simulado, exibe em tempo real o contador animado de acessos registrados em banco MySQL e direciona para os canais educativos do projeto (`@escudo.ifmg` e [escudo.sabara.app.br](https://escudo.sabara.app.br)).

## Funcionalidades

- **Registro de acessos com MySQL:** API interna em `/api/visits` com métodos `GET` (consulta) e `POST` (incremento atômico na tabela `visits`, registro `id = 1`, coluna `totalCount`).
- **Prevenção de duplicidade por navegador:** gravação da chave `escudo-phishing-action-register` no `localStorage` após o primeiro `POST`; acessos repetidos no mesmo navegador realizam apenas `GET`.
- **Encerramento automático da ação:** ao atingir a data configurada em `NEXT_PUBLIC_DATETIME_FINISH_ACTION`, a API passa a retornar um total fixo (`ACCESS_COUNT`) e a interface indica `(Ação finalizada)`.
- **Contador animado com regras visuais:** animação com `requestAnimationFrame`, exibição mínima de 3 dígitos (`000`), expansão automática a partir de `1000`, teto visual em `10000+` e subtítulo contextual com a data inicial da campanha (`NEXT_PUBLIC_DATETIME_INIT_COUNT`).

## Tecnologias

- **Framework:** Next.js 16 (App Router), React 19, TypeScript 5
- **Estilização e tipografia:** Tailwind CSS 4, `next/font/google` (`IBM Plex Sans` e `Mozilla Text`)
- **Banco de dados:** MySQL via `mysql2/promise` (pool de conexões em `libs/database.ts`)
- **Utilitários e lint:** `moment`, `extenso`, ESLint 9 (`eslint-config-next`)

## Pré-requisitos e configuração

- Node.js e npm
- Banco de dados MySQL com uma tabela `visits` contendo o registro inicial (`id = 1` e coluna numérica `totalCount`)

1. Instale as dependências:

```bash
npm install
```

2. Crie o arquivo `.env.local` (ou `.env`) a partir de `.env.example`:

```bash
cp .env.example .env.local
```

3. Configure as variáveis de ambiente:

| Variável | Descrição |
| --- | --- |
| `MYSQL_HOST` | Endereço do servidor MySQL. |
| `MYSQL_PORT` | Porta do servidor MySQL (padrão `3306`). |
| `MYSQL_USER` | Usuário de conexão com o banco. |
| `MYSQL_PASSWORD` | Senha do usuário MySQL. |
| `MYSQL_DATABASE` | Nome do banco de dados utilizado. |
| `NEXT_PUBLIC_DATETIME_INIT_COUNT` | Data/hora de início exibida no subtítulo da campanha (formato ISO-8601, ex.: `2026-09-21T00:00:00`). |
| `NEXT_PUBLIC_DATETIME_FINISH_ACTION` | Data/hora de encerramento da contagem ativa (formato ISO-8601). |
| `ACCESS_COUNT` | Quantidade fixa retornada pela API após o encerramento da ação. |

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento em `http://localhost:3000`. |
| `npm run build` | Gera o build de produção (`next build`). |
| `npm run start` | Executa a aplicação em modo de produção (`next start`). |
| `npm run lint` | Executa a análise de código com ESLint. |
| `npm run update` | Atualiza dependências e cria commit de build. |
| `npm run upgrade:deps` | Verifica atualizações de pacotes interativamente (`npm-check-updates`) e reinstala. |

## Endpoints

- `GET /api/visits` — retorna `{ "count": <número> }` com o total atual de visitas (ou o valor fixo `ACCESS_COUNT` após o término da ação).
- `POST /api/visits` — incrementa `totalCount` em `+1` enquanto a ação estiver ativa e retorna o total atualizado.

## Estrutura do projeto

```text
escudo-phishing/
├── app/
│   ├── api/visits/route.ts  # Route Handler GET/POST de contagem de acessos
│   ├── globals.css          # Estilos globais e tokens visuais
│   ├── layout.tsx           # Layout raiz, fontes e metadados da página
│   └── page.tsx             # Interface principal do alerta e contador animado
├── docs/                    # Documentação técnica do projeto
├── libs/
│   ├── database.ts          # Pool de conexões MySQL (mysql2/promise)
│   └── util.js              # Utilitários de formatação de texto
└── .env.example             # Modelo de variáveis de ambiente
```

## Documentação

- [Arquitetura](./docs/ARCHITECTURE.md)
- [Regras de negócio](./docs/BUSINESS-RULES.md)
- [Diretrizes de código](./docs/CODING-GUIDELINES.md)
- [Diretrizes de banco de dados](./docs/DATABASE-GUIDELINES.md)
- [Regras de commit](./docs/COMMIT-RULES.md)
