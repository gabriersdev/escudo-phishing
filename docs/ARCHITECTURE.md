# Arquitetura do Projeto

O projeto **Escudo Phishing** utiliza uma arquitetura baseada no ecossistema moderno do React com Next.js (App Router), focado em performance, simplicidade e facilidade de integração com APIs.

## Stack Tecnológico

1. **Frontend:**
   - **Next.js (App Router):** Framework React. O projeto utiliza Server e Client Components.
   - **React (v19):** Biblioteca base para componentização.
   - **Tailwind CSS (v4):** Framework de utilitários CSS para estilização. As regras customizadas (cores, tipografias) estão centralizadas no arquivo global `app/globals.css`.
   - **Fontes:** Utiliza `next/font/google` para importar `IBM Plex Sans` e `Mozilla Text` nativamente.

2. **Backend (API Next.js):**
   - **Route Handlers:** API interna gerenciada pelo Next.js (`app/api/visits/route.ts`).
   - A API expõe os métodos estritos `GET` (para buscar informações sem modificar estado) e `POST` (para modificar estado no banco).

3. **Banco de Dados:**
   - **MySQL:** Banco relacional.
   - **Conexão:** A comunicação com o banco ocorre através do pacote `mysql2/promise` via um pool de conexões único e reaproveitável, estruturado no arquivo utilitário `libs/database.ts`.

4. **Dependências Utilitárias:**
   - **extenso:** Biblioteca para conversão de números inteiros para suas respectivas representações por extenso em português.

## Fluxo de Dados (Data Flow)

1. **Acesso do Usuário:**
   Ao acessar a rota principal `/`, o componente client-side é renderizado e validação do `localStorage` é iniciada.
2. **Requisição HTTP (Client -> Server):**
   - Se é um acesso novo, o Client dispara um `POST` para `/api/visits`.
   - Se é um acesso repetido, o Client dispara um `GET` para `/api/visits`.
3. **Persistência (Server -> DB):**
   - A rota de API consome o pool MySQL em `libs/database.ts` e despacha a query ( `UPDATE` ou `SELECT` ) apropriada.
4. **Resposta e Interatividade:**
   - A resposta da API retorna o valor consolidado.
   - O Client processa o valor e inicia a animação via `requestAnimationFrame` que altera o estado local gradativamente, criando um efeito visual fluído de contagem.
