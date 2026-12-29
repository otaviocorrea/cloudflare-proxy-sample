# Cloudflare Proxy Sample

Demonstração de uma vitrine em modo de leitura com Workers e HTMLRewriter. A rota / aplica CSS e alterna duas fotos nos elementos img.aspect-square. Use /?original para comparar com a página sem essas alterações. As duas versões desativam scripts da origem, links da loja e submissão de formulários.

## Uso

Com Node.js e npm instalados, execute

```sh
npm ci
cp wrangler.example.jsonc wrangler.jsonc
touch snapshot.html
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

## Roteiro da apresentação

1. Em [worker.js](worker.js), mostre como o Worker busca a página e troca as imagens antes de responder.
2. Abra [panel.html](templates/panel.html) para mostrar o painel inserido no HTML. O [panel.css](public/panel.css) mantém os controles visíveis.
3. Em [custom.css](public/custom.css), mostre o fundo e os cartões. Clique em **Pausar CSS** para manter as fotos e retirar o tema.
4. Em [custom.js](public/custom.js), mostre como o botão altera o atributo data-theme no navegador. Use **Ver original** para restaurar também as fotos.

O arquivo local snapshot.html pode ficar vazio ou conter o HTML público da vitrine autorizada. Ele entra no pacote do Worker e fica fora do Git. Se a origem falhar ou demorar mais de quatro segundos para enviar os cabeçalhos, o painel indica **Cópia local** quando a reserva está disponível. Recursos externos ainda dependem da rede.
