# Cloudflare Proxy Sample

O Worker encaminha a navegação a uma única loja configurada em ORIGIN. O navegador mantém a preferência de exibir ou ocultar as fotos. O botão não recarrega a página.

## Apresentação

1. [worker.js](worker.js) encaminha requisições, mantém cookies de sessão separados e reescreve links e formulários da origem.
2. [panel.html](templates/panel.html) define o botão e os créditos.
3. [custom.css](public/custom.css) controla o painel e o enquadramento.
4. [custom.js](public/custom.js) troca as fotos quadradas e restaura os atributos originais. Também observa atualizações dinâmicas da loja.

## Workers Builds

Conecte a branch main ao Worker existente. Configure a variável de build WORKER_NAME com o nome exato do Worker. Use a raiz do repositório, npm run build e npm run deploy. O build cria wrangler.jsonc em um checkout limpo. O deploy preserva as variáveis existentes. Mantenha o domínio personalizado no painel e ORIGIN nas variáveis de execução do Worker, com a URL completa da vitrine.

## Desenvolvimento local

Execute npm ci e copie wrangler.example.jsonc para wrangler.jsonc. Configure o nome, a rota e ORIGIN no arquivo ignorado pelo Git. Execute npx wrangler dev. Para testar cookies Secure, use HTTPS. Não rode o build da integração sobre uma configuração local existente.

## Limites

Use uma loja autorizada e contas de teste. O proxy não armazena respostas em cache. Cookies de sessão Secure com caminho raiz recebem um prefixo específico do proxy. Integrações externas, URLs geradas por scripts e provedores de pagamento podem exigir configuração própria. Valide o checkout em homologação antes de usar dados reais.

## Fotos de Chimbinha

- [0.jpg, imprensalauro decom e Truu](https://commons.wikimedia.org/wiki/File:Chimbinha_(2009).jpg) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [1.jpg, Américo Nunes](https://commons.wikimedia.org/wiki/File:Chimbinha_(Banda_Calypso).jpg) · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)

O CSS enquadra as fotos em quadrados. Os arquivos mantêm as licenças indicadas.

