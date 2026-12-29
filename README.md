# Cloudflare Proxy Sample

Demonstração de uma vitrine em modo de leitura com Workers e HTMLRewriter. A rota / aplica CSS e alterna duas fotos nos elementos img.aspect-square. Use /?original para comparar com a página sem essas alterações. As duas versões desativam scripts, links da loja e submissão de formulários.

## Uso

Com Node.js e npm instalados, execute

```sh
npm ci
cp wrangler.example.jsonc wrangler.jsonc
```

Edite somente o arquivo local wrangler.jsonc. Defina name, routes[0].pattern e vars.ORIGIN com o nome do Worker, o subdomínio da sua zona e a URL pública completa da página autorizada. Se tiver várias contas, informe também account_id. Mantenha esse arquivo fora do Git.

```sh
npx wrangler dev
npx wrangler login
npx wrangler deploy
```

A origem precisa entregar HTML já renderizado com URLs absolutas para os recursos. Ajuste os seletores em worker.js conforme a loja. O domínio de origem pode aparecer no HTML entregue ao navegador. Não use páginas privadas ou com dados personalizados.

## Fotos de Chimbinha

- [0.jpg, imprensalauro decom e Truu](https://commons.wikimedia.org/wiki/File:Chimbinha_(2009).jpg) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [1.jpg, Américo Nunes](https://commons.wikimedia.org/wiki/File:Chimbinha_(Banda_Calypso).jpg) · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)

O CSS enquadra as fotos em quadrados. Os arquivos mantêm as licenças indicadas.
