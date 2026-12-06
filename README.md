# Site IdeasFor (Next.js)

Site novo da IdeasFor em Next.js 16 + Tailwind CSS 4 + Motion, com exportação estática.

## Páginas
- `/` — home (produtos, software sob medida, processo, contato)
- `/nfse/` — NFS-e ONE
- `/iflow/` — iFlow
- `/invest/` — Invest Pro

## Como rodar
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # gera a pasta out/ com HTML estático
```

## Como publicar
Envie o **conteúdo** da pasta `out/` para a raiz da hospedagem (mesmo lugar do index.html atual).
Funciona em qualquer servidor de arquivos estáticos (Apache, IIS, Nginx, Netlify, Vercel...).

## Onde editar
- Textos, preços e FAQ dos produtos: `lib/products.ts`
- Contato, WhatsApp e API do formulário: `lib/site.ts`
- Seções da home: `components/home/`
- Modelo das páginas de produto: `components/product/ProductPage.tsx`

## Atenção
A chave da API de e-mail (`lib/site.ts`) fica visível no navegador, como no site antigo.
Troque a chave e valide origem/limite de envios no servidor.
