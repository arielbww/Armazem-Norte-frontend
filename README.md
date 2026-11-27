# Armazém Norte Web

Front-end da loja do Armazém Norte. React + Vite + TypeScript, publicado no Cloudflare Pages.

Consome apenas a API `backend/` (`https://armazem-norte-backend.arielnunes124.workers.dev`). Produtos, categorias e lista de desejos passam pela API; o front não chama a Fake Store API diretamente.

## Visual

Concreto claro, asfalto e amarelo de sinalização. Tipografia Archivo para títulos/corpo e IBM Plex Mono para preços e códigos de corredor. Catálogo, busca, corredores, ordenação, lista de desejos e conta. Não há carrinho: o backend não implementa pedidos.

## Rodando localmente

```bash
cd frontend
npm install
cp .env.example .env       # VITE_API_URL=http://localhost:8787
npm run dev                # http://localhost:5173
```

Para apontar o dev para a API publicada:

```text
VITE_API_URL=https://armazem-norte-backend.arielnunes124.workers.dev
```

`VITE_API_URL` é lido no build. Mudar o valor exige novo build/deploy.

## Comandos

```bash
npm run dev        # servidor local
npm run build      # tsc + vite build, gera dist/
npm run preview    # serve dist/
npm run typecheck  # só TypeScript
```

## Deploy no Cloudflare Pages

Pelo painel: **Workers & Pages → Create application → Pages → Connect to Git**.

- Repo: este repositório.
- Branch: `main`.
- Build command: `npm run build`.
- Output directory: `dist`.
- Variável de build: já vem commitada em `.env.production`, não precisa cadastrar no painel.
  ```text
  VITE_API_URL=https://armazem-norte-backend.arielnunes124.workers.dev
  ```

Use nome de projeto `armazem-norte` para casar com o CORS já configurado na API (`PAGES_PROJECT=armazem-norte`). Se a Cloudflare der outro domínio, atualize `ALLOWED_ORIGINS` no Worker e redeploy.

O Pages faz fallback para `index.html` quando não há `404.html` na raiz, então rotas como `/lista` e `/conta` funcionam ao recarregar.

## Autenticação

Botão **Entrar** abre registro/login. A sessão vive no cookie `armazem_session`, `HttpOnly`, `Secure`, `SameSite=None` em HTTPS, emitido pelo Worker. Coração e gaveta pedem login. Não há seletor de cliente nem ID de cliente na URL.
