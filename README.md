# menu-cms

Sistema web de gestão de cardápio, mesas/áreas, categorias, produtos e comandas/pedidos para restaurantes e estabelecimentos gastronômicos, integrado a uma API REST em NestJS.

## Funcionalidades

- **Mesas / Áreas (`Spots`):** cadastro, edição, exclusão com confirmação, listagem e estados de carregamento, erro e vazio.
- **Categorias (`Categories`):** criação, edição, exclusão, status ativo/inativo, ícones e organização do cardápio.
- **Produtos (`Products`):** cadastro, edição, exclusão com confirmação, filtro por categoria, formatação de preços e fallback de imagem.
- **Comandas e Pedidos (`Guest Checks` / `Orders`):** visualização de mesas/comandas, criação de pedidos via modal e atualização do fluxo de status (`NEW` → `DELIVERY`).

## Tecnologias e bibliotecas

- **React** + **TypeScript**
- **Vite**
- **Tailwind CSS**
- **TanStack Query** (`@tanstack/react-query`) para cache, sincronização e mutações com a API
- **Axios** para requisições HTTP
- **Outras dependências instaladas:** *(liste aqui pacotes adicionais do seu `package.json`, como ícones ou roteamento, se aplicável)*

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto a partir do `.env.example`:

```bash
cp .env.example .env