# Menu CMS

Sistema web para gerenciamento de cardápio (categorias, produtos, mesas/spots, comandas e pedidos) integrado a uma API REST, com filtragem sincronizada via query string na URL (`?categoryId=...`), gerenciamento de estado assíncrono com TanStack Query e layout responsivo.

## Funcionalidades

- **CRUD de categorias, produtos e mesas (spots):** cadastro, edição, exclusão e visualização integrados à API, com imagem de fallback e feedback visual de carregamento, sucesso e erro.
- **Filtragem por categoria na URL:** sincronização entre navegação, filtro e listagem de produtos via `?categoryId=...` com `useSearchParams`.
- **Comandas e pedidos:** visualização de comandas em aberto, consulta de pedidos e itens, e atualização persistente de status pela API.
- **Layout responsivo:** cards, navegação e formulários adaptados para diferentes resoluções sem corte de botões ou estouro de texto.

## Tecnologias utilizadas

- React + TypeScript + Vite
- TanStack Query (`useQuery`, `useMutation`, `invalidateQueries`)
- Axios (instância única configurada com `VITE_API_URL`)
- React Router (`useSearchParams`)
- Tailwind CSS e componentes de UI (`shadcn/ui`)

## Configuração do ambiente

1. Instale as dependências:

   ```bash
   npm install